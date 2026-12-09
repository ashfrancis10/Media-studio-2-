create table if not exists site_copy (
  id int primary key,
  body jsonb not null,
  updated_at timestamptz not null default now()
);
