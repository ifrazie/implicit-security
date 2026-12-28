-- create contact_submission

create table public.contact_submission (
  id         bigint generated always as identity primary key,
  name       text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

-- New tables get RLS automatically; state it anyway so this migration doesn't depend on that default.
alter table public.contact_submission enable row level security;

-- Public contact form: anyone (anon) may submit. No SELECT/UPDATE/DELETE policy and no
-- grant for those, so submissions cannot be read or changed through the Data API;
-- they are read server-side (admin SDK / db query).
create policy "contact_submission_insert_anon" on public.contact_submission for insert
  to anon with check (true);

-- The Data API reaches a table only after a grant. Grant only INSERT, only to anon.
grant insert on public.contact_submission to anon;
