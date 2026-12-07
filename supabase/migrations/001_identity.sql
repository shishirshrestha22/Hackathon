create schema if not exists private;
create table public.profiles (
 id uuid primary key references auth.users(id),
 name text not null check(length(trim(name)) between 1 and 100),
 campus_id text not null check(length(trim(campus_id)) between 1 and 80),
 department text not null check(length(trim(department)) between 1 and 100),
 role text not null check(role in ('student','teacher','admin')),
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.audit_logs (
 id uuid primary key default gen_random_uuid(), actor uuid not null references public.profiles,
 action text not null, target uuid not null, created_at timestamptz not null default now()
);
create table public.notifications (
 id uuid primary key default gen_random_uuid(), recipient uuid not null references public.profiles,
 message text not null, created_at timestamptz not null default now(), read_at timestamptz
);
create index on public.notifications(recipient,created_at desc);
create function private.is_admin() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select from public.profiles where id=auth.uid() and role='admin' and approved)
$$;
alter table public.profiles enable row level security;
alter table public.audit_logs enable row level security;
alter table public.notifications enable row level security;
create policy profile_read on public.profiles for select to authenticated using(id=auth.uid() or private.is_admin());
create policy audit_read on public.audit_logs for select to authenticated using(private.is_admin());
create policy inbox_read on public.notifications for select to authenticated using(recipient=auth.uid());
revoke all on public.profiles,public.audit_logs,public.notifications from public,anon,authenticated;
grant select on public.profiles,public.audit_logs,public.notifications to authenticated;
grant usage on schema private to authenticated;
create function public.onboard(p_name text,p_campus_id text,p_department text,p_role text) returns void
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or p_role not in ('student','teacher') then raise insufficient_privilege; end if;
 insert into public.profiles(id,name,campus_id,department,role,approved)
 values(auth.uid(),trim(p_name),trim(p_campus_id),trim(p_department),p_role,p_role='student');
end $$;
create function public.approve_teacher(p_teacher uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if not private.is_admin() then raise insufficient_privilege; end if;
 update public.profiles set approved=true where id=p_teacher and role='teacher' and not approved;
 if found then
 insert into public.audit_logs(actor,action,target) values(auth.uid(),'teacher.approved',p_teacher);
 insert into public.notifications(recipient,message) values(p_teacher,'Your faculty account has been approved.');
 end if;
end $$;
create function public.read_notification(p_id uuid) returns void language sql security definer set search_path='' as $$
 update public.notifications set read_at=coalesce(read_at,now()) where id=p_id and recipient=auth.uid()
$$;
revoke all on function public.onboard(text,text,text,text), public.approve_teacher(uuid),public.read_notification(uuid) from public,anon;
grant execute on function public.onboard(text,text,text,text), public.approve_teacher(uuid),public.read_notification(uuid) to authenticated;
