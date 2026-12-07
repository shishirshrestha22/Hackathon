create table public.ai_conversations (
 id uuid primary key default gen_random_uuid(), owner uuid not null references public.profiles,
 title text not null check(length(title) between 1 and 100), created_at timestamptz not null default now()
);
create table public.ai_messages (
 id bigint generated always as identity primary key, conversation uuid not null references public.ai_conversations,
 role text not null check(role in ('user','assistant')), content text not null check(length(content) between 1 and 20000),
 created_at timestamptz not null default now()
);
create index on public.ai_conversations(owner,created_at desc);
create index on public.ai_messages(conversation,id);
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
create policy conversations_read on public.ai_conversations for select to authenticated using(owner=auth.uid());
create policy messages_read on public.ai_messages for select to authenticated using(exists(select from public.ai_conversations where id=conversation and owner=auth.uid()));
revoke all on public.ai_conversations,public.ai_messages from public,anon,authenticated;
grant select on public.ai_conversations,public.ai_messages to authenticated;
create function public.ask_attendance(p_offering uuid,p_conversation uuid default null) returns uuid
language plpgsql security definer set search_path='' as $$
declare thread uuid; subject_name text; first_day date; last_day date; total bigint; attended bigint; answer text; user_role text;
begin
 select role into user_role from public.profiles where id=auth.uid() and approved;
 if not(private.is_admin() or private.teaches(p_offering) or private.enrolled(p_offering)) then raise insufficient_privilege; end if;
 select subject into strict subject_name from public.offerings where id=p_offering;
 if p_conversation is null then
 insert into public.ai_conversations(owner,title) values(auth.uid(),left(subject_name||' attendance',100)) returning id into thread;
 else
 select id into strict thread from public.ai_conversations where id=p_conversation and owner=auth.uid() for update;
 end if;
 select count(*),count(*) filter(where present),min(day),max(day) into total,attended,first_day,last_day
 from public.attendance_records where offering=p_offering and (user_role in ('teacher','admin') or student=auth.uid());
 answer:=case when total=0 then format('%s: no attendance has been recorded.',subject_name)
 else format('%s, %s through %s: %s present out of %s recorded student-period entries (%s%%). %s absent.',subject_name,first_day,last_day,attended,total,round(100.0*attended/total,1),total-attended) end;
 insert into public.ai_messages(conversation,role,content) values(thread,'user','Summarize recorded attendance for '||subject_name||'.'),(thread,'assistant',answer);
 return thread;
end $$;
revoke all on function public.ask_attendance(uuid,uuid) from public,anon;
grant execute on function public.ask_attendance(uuid,uuid) to authenticated;
