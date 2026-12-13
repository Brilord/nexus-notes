create table if not exists public.nexus_workspace (user_id uuid primary key references auth.users(id) on delete cascade, notes jsonb not null check (jsonb_typeof(notes)='array'), revision bigint not null default 1);
alter table public.nexus_workspace enable row level security;
revoke all on public.nexus_workspace from anon;
grant select,insert,update on public.nexus_workspace to authenticated;
create policy "Read own workspace" on public.nexus_workspace for select to authenticated using ((select auth.uid())=user_id);
create policy "Insert own workspace" on public.nexus_workspace for insert to authenticated with check ((select auth.uid())=user_id);
create policy "Update own workspace" on public.nexus_workspace for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
