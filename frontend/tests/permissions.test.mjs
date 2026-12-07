import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'

test('campus identity, class scopes and atomic attendance',async t=>{
 const db=new PGlite()
 t.after(()=>db.close())
 await db.exec(`create role anon; create role authenticated; create schema auth;
 create table auth.users(id uuid primary key);
 create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid',true),'')::uuid $$;
 grant usage on schema auth to authenticated;`)
 const dir=new URL('../../supabase/migrations/',import.meta.url)
 for(const f of (await readdir(dir)).sort()) await db.exec(await readFile(new URL(f,dir),'utf8'))
 const [admin,teacher,student,peer,other]=Array.from({length:5},(_,i)=>'00000000-0000-4000-8000-00000000000'+i)
 for(const id of [admin,teacher,student,peer,other])await db.query('insert into auth.users values($1)',[id])
 await db.query("insert into profiles(id,name,campus_id,department,role,approved) values($1,'Admin','A','IT','admin',true)",[admin])
 const login=async id=>{await db.exec('reset role; set role authenticated');await db.query("select set_config('test.uid',$1,false)",[id])}
 const query=async(sql,args=[])=> (await db.query(sql,args)).rows
 const sign=async(role)=>query("select onboard('Test','ID','IT',$1)",[role])
 for(const [id,role] of [[student,'student'],[peer,'student'],[teacher,'teacher'],[other,'teacher']]){
 await login(id);await sign(role)
 }
 await t.test('self elevation denied by RPC, table grants and immutable onboarding',async()=>{
 await login(student);await assert.rejects(sign('admin'));await assert.rejects(sign('teacher'))
 await assert.rejects(query("update profiles set role='admin'"));await assert.rejects(query('select approve_teacher($1)',[teacher]))
 assert.equal((await query('select * from profiles')).length,1)
 })
 await t.test('pending faculty excluded; approval retry emits a single notification',async()=>{
 await login(admin)
 await assert.rejects(query("select create_offering('A','DBMS','Fall',$1)",[teacher]))
 await query('select approve_teacher($1)',[teacher]);await query('select approve_teacher($1)',[teacher])
 await query('select approve_teacher($1)',[other])
 await login(teacher);assert.equal((await query('select * from notifications')).length,1)
 })
 await login(admin)
 const [{id}]=await query("select create_offering('A','DBMS','Fall',$1) id",[teacher])
 await query('select enroll($1,$2)',[id,student])
 const mark=marks=>query("select record_attendance($1,'2026-12-07',1::smallint,$2::jsonb)",[id,JSON.stringify(marks)])
 await t.test('only assigned faculty may record attendance',async()=>{
 await login(other);assert.deepEqual(await query('select * from roster($1)',[id]),[]);await assert.rejects(mark({[student]:true}))
 await login(student);await assert.rejects(mark({[student]:true}))
 await login(teacher);assert.equal((await query('select * from roster($1)',[id]))[0].id,student)
 })
 await t.test('unenrolled row rolls back entire batch',async()=>{
 await assert.rejects(mark({[student]:true,[peer]:false}));assert.deepEqual(await query('select * from attendance_records'),[])
 })
 await t.test('retry is idempotent; correction changes student history and inbox',async()=>{
 await mark({[student]:true});await mark({[student]:true});await mark({[student]:false})
 await login(student);assert.equal((await query('select * from attendance_records'))[0].present,false)
 const notes=await query('select * from notifications');assert.equal(notes.length,2)
 await query('select read_notification($1)',[notes[0].id]);assert.equal((await query('select * from notifications where read_at is not null')).length,1)
 })
 await t.test('peer cannot read private history, roster, notifications or audit',async()=>{
 await login(peer)
 for(const table of ['offerings','enrollments','attendance_records','notifications','audit_logs'])assert.deepEqual(await query('select * from '+table),[])
 })
 await t.test('attendance answers use fresh records and private durable threads',async()=>{
 await login(student)
 const [{thread}]=await query('select ask_attendance($1) thread',[id])
 let messages=await query('select content from ai_messages order by id')
 assert.match(messages[1].content,/0 present out of 1/)
 await login(teacher);await mark({[student]:true})
 await login(student);await query('select ask_attendance($1,$2)',[id,thread])
 messages=await query('select content from ai_messages order by id')
 assert.match(messages[3].content,/1 present out of 1/)
 await login(peer);assert.deepEqual(await query('select * from ai_messages'),[])
 await assert.rejects(query('select ask_attendance($1,$2)',[id,thread]))
 await login(teacher);await assert.rejects(query('select ask_attendance($1,$2)',[id,thread]))
 })
})
