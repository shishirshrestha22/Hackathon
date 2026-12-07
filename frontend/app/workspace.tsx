'use client'
import {useEffect,useState,type FormEvent} from 'react'
import AttendanceAssistant from './attendance-assistant'
export type Profile={id:string,name:string,role:'student'|'teacher'|'admin',approved:boolean,department:string,campus_id:string}
// Response shapes follow the API contracts for the selected route.
export type Api=(path:string,body?:object)=>Promise<any>
type Offering={id:string,class_name:string,subject:string,term:string}
type Mark={student:string,day:string,slot:number,present:boolean}
export default function Academic({api,profile,revision}:{api:Api,profile:Profile,revision:number}){
 const [classes,setClasses]=useState<Offering[]>([]),[directory,setDirectory]=useState<Profile[]>([])
 const [id,select]=useState(''),[roster,setRoster]=useState<Profile[]>([]),[records,setRecords]=useState<Mark[]>([])
 const [day,setDay]=useState(()=>new Date().toLocaleDateString('en-CA')),[slot,setSlot]=useState('1')
 const [marks,setMarks]=useState<Record<string,boolean>>({}),[epoch,refresh]=useState(0)
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[ready,setReady]=useState(false)
 useEffect(()=>{let active=true
  Promise.all([api('/classes'),profile.role==='admin'?api('/admin/directory'):Promise.resolve([])])
    .then(([rows,people])=>{if(active){setClasses(rows);setDirectory(people);select(old=>old||rows[0]?.id||'')}})
    .catch(e=>{if(active)setError(e.message)})
  return ()=>{active=false}
 },[epoch,revision])
 useEffect(()=>{let active=true;setMarks({});setRoster([]);setRecords([]);setReady(false)
  if(id)Promise.all([profile.role==='student'?Promise.resolve([]):api('/classes/'+id+'/roster'),api('/classes/'+id+'/attendance'+(profile.role==='teacher'?'?day='+day+'&slot='+slot:''))])
  .then(([people,rows]:[Profile[],Mark[]])=>{if(active){setRoster(people);setRecords(rows);setMarks(Object.fromEntries(rows.map(x=>[x.student,x.present])));setReady(true)}})
  .catch(e=>{if(active)setError(e.message)})
  return ()=>{active=false}
 },[id,day,slot,epoch,revision])
 async function send(path:string,body:object){
  setBusy(true);setError('')
  try{await api(path,body);refresh(x=>x+1)}catch(e){setError((e as Error).message)}finally{setBusy(false)}
 }
 function form(e:FormEvent<HTMLFormElement>,path:string){e.preventDefault();send(path,Object.fromEntries(new FormData(e.currentTarget)))}
 const teacher=profile.role==='teacher'
 return <section><h2>Classes and attendance</h2>{error&&<p role="alert">{error} <button onClick={()=>{setError('');refresh(x=>x+1)}}>Retry</button></p>}
 {profile.role==='admin'&&<details><summary>Create a class offering</summary><form onSubmit={e=>form(e,'/classes')}>
 {['Class name','Subject','Term'].map(t=><label key={t}>{t}<input required maxLength={100} name={t.toLowerCase().replace(' ','_')}/></label>)}
 <label>Assigned teacher<select required name="teacher"><option value="">Choose a teacher</option>{directory.filter(p=>p.role==='teacher').map(p=><option key={p.id} value={p.id}>{p.name} · {p.campus_id}</option>)}</select></label><button disabled={busy}>Create offering</button></form></details>}
 {classes.length?<label>Class offering<select value={id} onChange={e=>{setReady(false);select(e.target.value)}}>{classes.map(c=><option key={c.id} value={c.id}>{c.class_name} · {c.subject} · {c.term}</option>)}</select></label>:<p>No class offerings available.</p>}
 {id&&profile.role==='admin'&&<form onSubmit={e=>form(e,'/classes/'+id+'/enroll')}><label>Enroll student<select required name="student"><option value="">Choose a student</option>{directory.filter(p=>p.role==='student'&&!roster.some(r=>r.id===p.id)).map(p=><option key={p.id} value={p.id}>{p.name} · {p.campus_id}</option>)}</select></label><button disabled={busy||!ready}>Enroll</button></form>}
 <AttendanceAssistant api={api} offering={id}/>
 {id&&teacher&&<><div className="row"><label>Session date<input type="date" value={day} onChange={e=>{setReady(false);setDay(e.target.value)}}/></label><label>Period<input type="number" min="1" max="20" value={slot} onChange={e=>{setReady(false);setSlot(e.target.value)}}/></label></div>
 {roster.map(p=><label key={p.id}>{p.name} · {p.campus_id}<select value={marks[p.id]===undefined?'':String(marks[p.id])} onChange={e=>setMarks({...marks,[p.id]:e.target.value==='true'})}><option value="" disabled>Choose status</option><option value="true">Present</option><option value="false">Absent</option></select></label>)}
 {ready&&!roster.length?<p>No enrolled students.</p>:<button disabled={busy||!ready||!roster.length||roster.some(p=>marks[p.id]===undefined)} onClick={()=>send('/classes/'+id+'/attendance',{day,slot:Number(slot),marks})}>Save attendance</button>}</>}
 {ready&&!teacher&&<><h3>Attendance history</h3>{records.length?<><p>{records.filter(r=>r.present).length} present out of {records.length} recorded entries.</p><ul>{records.map(r=><li key={[r.day,r.slot,r.student].join('-')}>{r.day} · Period {r.slot} · {profile.role==='admin'?(roster.find(p=>p.id===r.student)?.name||r.student)+' · ':''}{r.present?'Present':'Absent'}</li>)}</ul></>:<p>No attendance recorded for this offering.</p>}</>}</section>
}
