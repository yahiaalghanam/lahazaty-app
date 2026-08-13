-- Lahazaty — initial schema, matches Section 3 of the Technical Plan doc.
-- Run this in the Supabase SQL editor (or via `supabase db push`) on a fresh project.

create table users (
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,
  name text,
  role text not null default 'host' check (role in ('host', 'planner', 'business')),
  created_at timestamptz not null default now()
);

create table events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references users(id) on delete cascade,
  slug text unique not null,
  type text not null check (type in ('wedding','birthday','corporate','graduation','other')),
  title text not null,
  template_id text,
  palette jsonb,
  font_pairing text,
  event_date timestamptz not null,
  city text,
  gender_segregated boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  -- Kept as jsonb rather than dedicated tables since neither needs
  -- relational querying on its own fields — see the note in lib/queries.ts.
  venues jsonb not null default '[]',
  schedule jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table event_stages (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  name text not null,
  date date,
  time text,
  location_name text,
  location_url text,
  sort_order int not null default 0
);

create table households (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  name text not null,
  rsvp_mode text not null default 'family' check (rsvp_mode in ('individual','family')),
  max_guests int not null default 4
);

create table guests (
  id uuid primary key default gen_random_uuid(),
  household_id uuid references households(id) on delete cascade,
  name text not null,
  hall text check (hall in ('men','women')),
  status text not null default 'pending' check (status in ('pending','confirmed','declined')),
  guest_count int not null default 1,
  notes text,
  method text check (method in ('link','whatsapp')),
  checked_in_at timestamptz
);

create table media (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  url text not null,
  type text not null check (type in ('photo','video')),
  sort_order int not null default 0
);

-- Row Level Security: owners can manage their own events; guest-facing
-- reads happen through a service-role function, not direct table access,
-- so RSVP submission doesn't require guests to have an account.
alter table events enable row level security;
create policy "Owners manage their own events"
  on events for all
  using (auth.uid() = owner_id);
