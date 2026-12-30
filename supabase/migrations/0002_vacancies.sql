-- Vacancies with an online form, and the applications sent through it.

create table public.vacancies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  title_hi text not null default '',
  organization text not null,
  registration text not null default '',
  openings text not null default '',
  last_date date not null,
  dates jsonb not null default '[]' check (jsonb_typeof(dates) = 'array'),
  duties jsonb not null default '[]' check (jsonb_typeof(duties) = 'array'),
  benefits jsonb not null default '[]' check (jsonb_typeof(benefits) = 'array'),
  grades jsonb not null default '[]' check (jsonb_typeof(grades) = 'array'),
  pay_note text not null default '',
  test_text text not null default '',
  test_facts jsonb not null default '[]' check (jsonb_typeof(test_facts) = 'array'),
  whatsapp text not null default '',
  email text not null default '',
  form_open boolean not null default true,
  question text not null,
  declaration text not null,
  thanks text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.vacancy_applications (
  id uuid primary key default gen_random_uuid(),
  number int generated always as identity (start with 1001) unique,
  vacancy uuid not null references public.vacancies (id) on delete restrict,
  name text not null check (length(name) <= 80),
  guardian text not null check (length(guardian) <= 80),
  birth_date date not null,
  gender text not null check (gender in ('Male', 'Female', 'Other')),
  mobile text not null check (mobile ~ '^[6-9][0-9]{9}$'),
  mobile_2 text check (mobile_2 ~ '^[6-9][0-9]{9}$'),
  email text not null check (length(email) <= 120),
  state text not null check (length(state) <= 60),
  district text not null check (length(district) <= 60),
  address text not null check (length(address) <= 300),
  pin text not null check (pin ~ '^[1-9][0-9]{5}$'),
  qualification text not null check (length(qualification) <= 60),
  qualification_details text not null check (length(qualification_details) <= 160),
  occupation text not null check (length(occupation) <= 120),
  experience text check (length(experience) <= 1000),
  statement text not null check (length(statement) <= 1500),
  status text not null default 'new' check (status in ('new', 'shortlisted', 'selected', 'rejected')),
  created_at timestamptz not null default now()
);
create index vacancy_applications_list on public.vacancy_applications (vacancy, created_at desc);

-- Access rules. Nothing is allowed until it is granted here.
revoke all on public.vacancies, public.vacancy_applications from anon, authenticated;
grant all on public.vacancies, public.vacancy_applications to service_role;

alter table public.vacancies enable row level security;
grant select on public.vacancies to anon;
grant select, insert, update, delete on public.vacancies to authenticated;
create policy "Visitors read published rows" on public.vacancies for select to anon using (published);
create policy "Admins manage" on public.vacancies for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create trigger touch before update on public.vacancies for each row execute function public.touch_updated_at();

-- Applications: visitors can neither read nor add them here. The website adds them from the server,
-- only admins read them, and only their status can be changed.
alter table public.vacancy_applications enable row level security;
grant select, delete on public.vacancy_applications to authenticated;
grant update (status) on public.vacancy_applications to authenticated;
create policy "Admins manage" on public.vacancy_applications for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Text that is already saved: a menu link after "Notices", and what happens to the details of applicants.
update public.site_content set value = jsonb_set(value, '{items}', (
    select jsonb_agg(item order by place) from (
      select item, n * 2 as place from jsonb_array_elements(value -> 'items') with ordinality as i (item, n)
      union all
      select '{"label": "Vacancies", "href": "/vacancies"}'::jsonb, coalesce(
        (select n * 2 + 1 from jsonb_array_elements(value -> 'items') with ordinality as i (item, n) where item ->> 'href' = '/notices' limit 1), 1000)
    ) as all_items))
where key = 'menu' and not value -> 'items' @> '[{"href": "/vacancies"}]';

update public.site_content set value = jsonb_insert(value, '{sections,2}', jsonb_build_object('heading', 'Vacancy applications', 'text',
  E'When you apply for a vacancy, we save the details you fill in: your name, date of birth, contact details, address, qualification and answers. Only the people who handle the applications can see them.\n\nWe use them to select candidates and to contact you. Write to us if you want your application deleted.'))
where key = 'privacy' and not value -> 'sections' @> '[{"heading": "Vacancy applications"}]';

update public.site_content set value = jsonb_set(value, '{intro}', to_jsonb(replace(value ->> 'intro', 'We never collect forms or fees.', 'We never collect exam forms or fees.')))
where key = 'forms' and value ->> 'intro' like '%We never collect forms or fees.%';
