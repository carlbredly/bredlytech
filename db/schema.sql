-- Schéma de la base Neon (Postgres) du site Bredly Technologies.
-- Idempotent : peut être relancé sans risque (`npm run db:setup`).

create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text not null default '',
  project_type text not null default '',
  message text not null
);

create index if not exists contact_submissions_created_at_idx
  on contact_submissions (created_at desc);

create table if not exists portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null,
  description text not null default '',
  tags text[] not null default '{}',
  category text not null default 'Web'
    check (category in ('Web', 'Mobile', 'SaaS', 'AI')),
  href text not null default '',
  image text not null default '',
  image_alt text not null default '',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0
);

create index if not exists portfolio_projects_sort_idx
  on portfolio_projects (sort_order asc, created_at asc);
