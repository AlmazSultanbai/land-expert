create extension if not exists "pgcrypto";

create table if not exists scoring_settings (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'default',
  is_active boolean not null default true,
  weights jsonb not null,
  penalties jsonb not null,
  toggles jsonb not null,
  thresholds jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists imports (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  file_type text not null,
  status text not null default 'processed',
  column_mapping jsonb not null default '{}'::jsonb,
  summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists plots (
  id uuid primary key default gen_random_uuid(),
  external_id text,
  name text not null,
  location text not null,
  district text not null,
  country text not null default 'Кыргызстан',
  area_sqm numeric not null default 0,
  price_per_sqm numeric not null default 0,
  distance_to_center_km numeric not null default 0,
  has_water boolean not null default false,
  has_electricity boolean not null default false,
  has_gas boolean not null default false,
  land_type text not null,
  building_permit boolean not null default false,
  infrastructure_score numeric not null default 0,
  demand_score numeric not null default 0,
  priority_score numeric,
  priority_category text,
  score_explanation jsonb not null default '[]'::jsonb,
  extra_attributes jsonb not null default '{}'::jsonb,
  source_import_id uuid references imports(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists plot_score_logs (
  id uuid primary key default gen_random_uuid(),
  plot_id uuid not null references plots(id) on delete cascade,
  settings_id uuid references scoring_settings(id) on delete set null,
  normalized_factors jsonb not null default '{}'::jsonb,
  raw_factors jsonb not null default '{}'::jsonb,
  final_score numeric not null,
  category text not null,
  explanation text,
  created_at timestamptz not null default now()
);

create table if not exists custom_fields (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  label text not null,
  type text not null,
  is_filterable boolean not null default false,
  is_scoring_factor boolean not null default false,
  config jsonb not null default '{}'::jsonb
);
