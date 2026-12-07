create table public.offerings (
 id uuid primary key default gen_random_uuid(), class_name text not null, subject text not null, term text not null,
 teacher uuid not null references public.profiles, unique(class_name,subject,term),
 check(length(trim(class_name)) between 1 and 100 and length(trim(subject)) between 1 and 100 and length(trim(term)) between 1 and 100)
);
create table public.enrollments (
 offering uuid references public.offerings, student uuid references public.profiles, primary key(offering,student)
);
create table public.attendance_records (
 offering uuid not null, student uuid not null, day date not null, slot smallint not null check(slot between 1 and 20),
 present boolean not null, updated_at timestamptz not null default now(), primary key(offering,student,day,slot),
 foreign key(offering,student) references public.enrollments
);
create index on public.enrollments(student);
create index on public.offerings(teacher);
create function private.teaches(o uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.offerings c join public.profiles p on p.id=c.teacher
 where c.id=o and p.id=auth.uid() and p.role='teacher' and p.approved)
$$;
create function private.enrolled(o uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.enrollments where offering=o and student=auth.uid())
$$;
alter table public.offerings enable row level security;
alter table public.enrollments enable row level security;
alter table public.attendance_records enable row level security;
create policy offering_read on public.offerings for select to authenticated using(private.is_admin() or private.teaches(id) or private.enrolled(id));
create policy roster_read on public.enrollments for select to authenticated using(private.is_admin() or private.teaches(offering) or student=auth.uid());
create policy attendance_read on public.attendance_records for select to authenticated using(private.is_admin() or private.teaches(offering) or student=auth.uid());
revoke all on public.offerings,public.enrollments,public.attendance_records from public,anon,authenticated;
grant select on public.offerings,public.enrollments,public.attendance_records to authenticated;
create function public.create_offering(p_class_name text,p_subject text,p_term text,p_teacher uuid) returns uuid language plpgsql security definer set search_path='' as $$
declare result uuid;
begin
 if not private.is_admin() then raise insufficient_privilege; end if;
 if not exists(select from public.profiles where id=p_teacher and role='teacher' and approved) then raise check_violation; end if;
 insert into public.offerings(class_name,subject,term,teacher) values(trim(p_class_name),trim(p_subject),trim(p_term),p_teacher) returning id into result;
 insert into public.audit_logs(actor,action,target) values(auth.uid(),'offering.created',result);
 return result;
end $$;
create function public.enroll(p_offering uuid,p_student uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise insufficient_privilege; end if;
 if not exists(select from public.profiles where id=p_student and role='student' and approved) then raise check_violation; end if;
 insert into public.enrollments values(p_offering,p_student) on conflict do nothing;
 if found then insert into public.audit_logs(actor,action,target) values(auth.uid(),'student.enrolled',p_student); end if;
end $$;
create function public.roster(p_offering uuid) returns table(id uuid,name text,campus_id text) language sql stable security definer set search_path='' as $$
 select p.id,p.name,p.campus_id from public.enrollments e join public.profiles p on p.id=e.student
 where e.offering=p_offering and (private.teaches(p_offering) or private.is_admin()) order by p.name,p.id
$$;
create function public.record_attendance(p_offering uuid,p_day date,p_slot smallint,p_marks jsonb) returns void language plpgsql security definer set search_path='' as $$
declare item record;
begin
 if not private.teaches(p_offering) then raise insufficient_privilege; end if;
 if jsonb_typeof(p_marks) is distinct from 'object' or p_marks='{}'::jsonb then raise check_violation; end if;
 for item in select key,value from jsonb_each(p_marks) order by key loop
 if jsonb_typeof(item.value)<>'boolean' then raise check_violation; end if;
 insert into public.attendance_records as a(offering,student,day,slot,present) values(p_offering,item.key::uuid,p_day,p_slot,item.value::boolean)
 on conflict(offering,student,day,slot) do update set present=excluded.present,updated_at=now() where a.present<>excluded.present;
 if found then
 insert into public.notifications(recipient,message) values(item.key::uuid,format('Attendance for %s, session %s: %s.',p_day,p_slot,case when item.value::boolean then 'present' else 'absent' end));
 insert into public.audit_logs(actor,action,target) values(auth.uid(),format('attendance.%s.%s.%s.%s',p_day,p_slot,item.key,item.value),p_offering);
 end if;
 end loop;
end $$;
revoke all on function public.create_offering(text,text,text,uuid),public.enroll(uuid,uuid),public.roster(uuid),public.record_attendance(uuid,date,smallint,jsonb) from public,anon;
grant execute on function public.create_offering(text,text,text,uuid),public.enroll(uuid,uuid),public.roster(uuid),public.record_attendance(uuid,date,smallint,jsonb) to authenticated;
