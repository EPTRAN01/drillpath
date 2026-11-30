create table if not exists user_state (
  owner_sub text not null,
  stage text not null default 'production',
  state jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (owner_sub, stage)
);

create index if not exists user_state_updated_at_idx on user_state (updated_at desc);
