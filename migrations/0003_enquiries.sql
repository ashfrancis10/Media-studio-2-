create table if not exists enquiries (
  id bigserial primary key,
  name text not null,
  business text not null,
  kind text not null,
  message text not null,
  created_at timestamptz not null default now()
);
