# SUPABASE_RESERVATION_SETUP.md — The Myth Sky Lounge, Varanasi

## 1. Environment Configuration
Copy `.env.example` to `.env.local` and populate:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

*(Never commit `.env.local` or expose service-role keys in `NEXT_PUBLIC_*` variables.)*

## 2. Database Migration
Apply `supabase/migrations/0001_reservations_schema.sql` in your Supabase SQL Editor or via Supabase CLI:
- Creates `venue_settings`, `seating_areas`, `venue_tables`, `reservations`, `reservation_tables` (with `btree_gist` exclusion constraint to prevent overlapping confirmed bookings), `blocked_periods`, `admin_profiles`, and `reservation_status_history`.
- Enables Row Level Security (RLS) on all tables: anonymous users may only `INSERT` `PENDING` reservations and cannot read guest PII.

## 3. Admin Account Setup
1. Create an administrator user in **Supabase Auth**.
2. Insert their `auth.users.id` into `admin_profiles` with `role = 'admin'` and `is_active = true`.
