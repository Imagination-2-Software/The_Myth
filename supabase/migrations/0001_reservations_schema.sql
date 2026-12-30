-- The Myth Sky Lounge — Varanasi
-- Initial Reservation & Table Inventory Schema (Pending application to Supabase)

create extension if not exists "pgcrypto";
create extension if not exists "btree_gist";

create type reservation_status as enum (
  'PENDING',
  'CONFIRMED',
  'DECLINED',
  'CANCELLED',
  'COMPLETED',
  'NO_SHOW'
);

create table if not exists venue_settings (
  id uuid primary key default gen_random_uuid(),
  timezone text not null default 'Asia/Kolkata',
  open_time time not null default '15:00:00',
  close_time time not null default '00:00:00',
  slot_interval_minutes integer not null default 30,
  default_duration_minutes integer not null default 120,
  min_notice_minutes integer not null default 60,
  max_advance_days integer not null default 30,
  max_party_size integer not null default 12,
  updated_at timestamptz not null default now()
);

create table if not exists seating_areas (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists venue_tables (
  id uuid primary key default gen_random_uuid(),
  table_code text not null unique,
  display_name text not null,
  area_id uuid references seating_areas(id) on delete set null,
  capacity integer not null check (capacity > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  booking_reference text not null unique,
  full_name text not null,
  mobile_number text not null,
  email text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  guest_count integer not null check (guest_count > 0),
  seating_preference text,
  occasion text not null,
  special_requests text,
  status reservation_status not null default 'PENDING',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index if not exists idx_reservations_starts_at on reservations(starts_at);
create index if not exists idx_reservations_status on reservations(status);

create table if not exists reservation_tables (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references reservations(id) on delete cascade,
  table_id uuid not null references venue_tables(id) on delete restrict,
  reserved_range tstzrange not null,
  exclude using gist (table_id with =, reserved_range with &&)
);

create table if not exists blocked_periods (
  id uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  table_id uuid references venue_tables(id) on delete cascade,
  area_id uuid references seating_areas(id) on delete cascade,
  reason text,
  is_active boolean not null default true,
  check (ends_at > starts_at)
);

create table if not exists admin_profiles (
  user_id uuid primary key,
  display_name text not null,
  role text not null check (role in ('admin', 'manager')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists reservation_status_history (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references reservations(id) on delete cascade,
  previous_status reservation_status,
  new_status reservation_status not null,
  changed_by uuid references admin_profiles(user_id),
  internal_note text,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table venue_settings enable row level security;
alter table seating_areas enable row level security;
alter table venue_tables enable row level security;
alter table reservations enable row level security;
alter table reservation_tables enable row level security;
alter table blocked_periods enable row level security;
alter table admin_profiles enable row level security;
alter table reservation_status_history enable row level security;

-- Public can only INSERT a PENDING reservation; no public SELECT/UPDATE/DELETE on guest PII
create policy "Public can insert pending reservations"
  on reservations for insert
  to anon, authenticated
  with check (status = 'PENDING');

-- Active admins can manage all tables
create policy "Admins manage reservations"
  on reservations for all
  to authenticated
  using (exists (select 1 from admin_profiles ap where ap.user_id = auth.uid() and ap.is_active = true));

create policy "Admins manage venue_tables"
  on venue_tables for all
  to authenticated
  using (exists (select 1 from admin_profiles ap where ap.user_id = auth.uid() and ap.is_active = true));

create policy "Admins manage reservation_tables"
  on reservation_tables for all
  to authenticated
  using (exists (select 1 from admin_profiles ap where ap.user_id = auth.uid() and ap.is_active = true));

create policy "Admins manage venue_settings"
  on venue_settings for all
  to authenticated
  using (exists (select 1 from admin_profiles ap where ap.user_id = auth.uid() and ap.is_active = true));
