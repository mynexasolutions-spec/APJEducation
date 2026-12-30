-- APJ Education: tables, access rules and helper functions.
-- Visitors (anon) can only read published content. Every change needs a signed-in user listed in public.admins.

-- Who may use the dashboard ------------------------------------------------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end $$;

-- Content --------------------------------------------------------------------
create table public.exams (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  short text not null,
  name text not null,
  name_hi text not null default '',
  field text not null default '',
  body text not null default '',
  image text not null,
  image_alt text not null default '',
  official_url text not null,
  official_papers_url text not null,
  about text not null default '',
  eligibility text not null default '',
  stages jsonb not null default '[]' check (jsonb_typeof(stages) = 'array'),
  subjects jsonb not null default '[]' check (jsonb_typeof(subjects) = 'array'),
  sort int not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.papers (
  id uuid primary key default gen_random_uuid(),
  exam text not null references public.exams (slug) on update cascade on delete restrict,
  year int not null check (year between 1950 and 2100),
  paper text not null,
  questions int check (questions > 0),
  file text not null,
  size_kb int check (size_kb > 0),
  pages int check (pages > 0),
  sample boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index papers_exam_year on public.papers (exam, year desc);

create table public.booklets (
  id uuid primary key default gen_random_uuid(),
  exam text not null references public.exams (slug) on update cascade on delete restrict,
  title text not null,
  subject text not null,
  summary text not null default '',
  file text not null,
  size_kb int check (size_kb > 0),
  pages int check (pages > 0),
  sample boolean not null default false,
  sort int not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index booklets_exam on public.booklets (exam);

create table public.application_forms (
  id uuid primary key default gen_random_uuid(),
  exam text not null references public.exams (slug) on update cascade on delete restrict,
  title text not null,
  opens date,
  closes date,
  exam_date text,
  note text,
  apply_url text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (closes >= opens)
);
create index application_forms_exam on public.application_forms (exam);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('exam', 'session')),
  exam text references public.exams (slug) on update cascade on delete restrict,
  title text not null,
  detail text not null default '',
  start_date date not null,
  end_date date,
  sample boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index events_exam on public.events (exam);

create table public.notices (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  posted_on date not null default current_date,
  exam text references public.exams (slug) on update cascade on delete restrict,
  title text not null,
  title_hi text not null default '',
  body text not null,
  link_label text,
  link_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index notices_exam on public.notices (exam);

create table public.faq_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  icon text not null default 'help',
  title text not null,
  title_hi text not null default '',
  sort int not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.faq_items (
  id uuid primary key default gen_random_uuid(),
  topic text not null references public.faq_topics (slug) on update cascade on delete restrict,
  question text not null,
  question_hi text not null default '',
  answer text not null,
  answer_hi text not null default '',
  link_label text,
  link_url text,
  on_home boolean not null default false,
  sort int not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index faq_items_topic on public.faq_items (topic);

-- Site details and the text and photos of each page, one row per page.
create table public.site_content (
  key text primary key check (key ~ '^[a-z_]+$'),
  value jsonb not null check (jsonb_typeof(value) = 'object'),
  updated_at timestamptz not null default now()
);

-- Contact form -----------------------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  topic text not null check (length(topic) <= 80),
  name text not null check (length(name) <= 80),
  email text not null check (length(email) <= 120),
  exam text check (length(exam) <= 80),
  message text not null check (length(message) <= 1000),
  status text not null default 'new' check (status in ('new', 'read', 'done')),
  created_at timestamptz not null default now()
);
create index contact_messages_created on public.contact_messages (created_at desc);

-- Counts attempts, so the contact form and the login cannot be flooded. Keys are hashes, not IP addresses.
create table public.rate_limits (
  key text primary key,
  hits int not null,
  resets_at timestamptz not null
);

create function public.hit_limit(p_key text, p_max int, p_seconds int) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare n int;
begin
  delete from public.rate_limits where resets_at < now();
  insert into public.rate_limits as r (key, hits, resets_at)
  values (p_key, 1, now() + make_interval(secs => p_seconds))
  on conflict (key) do update set hits = r.hits + 1
  returning hits into n;
  return n <= p_max;
end $$;

-- Access rules -------------------------------------------------------------------
-- Nothing is allowed until it is granted here, whatever the project's default privileges are.
revoke all on all tables in schema public from anon, authenticated;
revoke all on function public.is_admin(), public.touch_updated_at(), public.hit_limit(text, int, int) from public, anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant execute on function public.is_admin() to authenticated, service_role;
grant execute on function public.hit_limit(text, int, int) to service_role;

do $$
declare t text;
begin
  foreach t in array array['exams', 'papers', 'booklets', 'application_forms', 'events', 'notices', 'faq_topics', 'faq_items'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "Visitors read published rows" on public.%I for select to anon using (published)', t);
    execute format('create policy "Admins manage" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

alter table public.site_content enable row level security;
grant select on public.site_content to anon;
grant select, insert, update on public.site_content to authenticated;
create policy "Visitors read" on public.site_content for select to anon using (true);
create policy "Admins manage" on public.site_content for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create trigger touch before update on public.site_content for each row execute function public.touch_updated_at();

-- Messages: only admins read them, and only their status can be changed. The website adds them from the server.
alter table public.contact_messages enable row level security;
grant select, delete on public.contact_messages to authenticated;
grant update (status) on public.contact_messages to authenticated;
create policy "Admins manage" on public.contact_messages for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

alter table public.admins enable row level security;
grant select on public.admins to authenticated;
create policy "Admins see admins" on public.admins for select to authenticated using ((select public.is_admin()));

-- No grants and no policies: only the hit_limit function touches it.
alter table public.rate_limits enable row level security;
