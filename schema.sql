-- KK Global Ventures: database setup.
-- 1) Replace YOUR_ADMIN_EMAIL (appears many times) with the email you will log in with.
-- 2) Paste everything into Supabase > SQL Editor > Run.

create table if not exists public.site_content (id int primary key default 1 check (id = 1), data jsonb not null default '{}', updated_at timestamptz default now());
alter table public.site_content enable row level security;
create policy "Anyone can read site content" on public.site_content for select using (true);
create policy "Admin can change site content" on public.site_content for all to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL') with check ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
insert into public.site_content (id, data) values (1, '{}') on conflict do nothing;

create table if not exists public.submissions (id bigint generated always as identity primary key, type text, payload jsonb, created_at timestamptz default now());
alter table public.submissions enable row level security;
create policy "Anyone can send an enquiry" on public.submissions for insert to anon, authenticated with check (true);
create policy "Admin reads enquiries" on public.submissions for select to authenticated using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
create policy "Admin deletes enquiries" on public.submissions for delete to authenticated using ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

insert into storage.buckets (id, name, public) values ('media', 'media', true), ('uploads', 'uploads', false) on conflict (id) do nothing;
create policy "Anyone can view site media" on storage.objects for select using (bucket_id = 'media');
create policy "Admin manages site media" on storage.objects for all to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL') with check (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
create policy "Anyone can upload a CV" on storage.objects for insert to anon, authenticated with check (bucket_id = 'uploads');
create policy "Admin reads CVs" on storage.objects for select to authenticated using (bucket_id = 'uploads' and (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
create policy "Admin deletes CVs" on storage.objects for delete to authenticated using (bucket_id = 'uploads' and (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');
