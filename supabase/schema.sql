-- Run this whole file in Supabase Dashboard → SQL Editor → New query → Run.
-- Sets up tables, anonymous-friendly handles, and Row Level Security policies.

-- 1. Enable anonymous sign-ins (also toggle this in Dashboard → Authentication → Providers → Anonymous)

-- 2. Profiles table — one row per auth user, holds the anonymous handle
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  handle text unique not null,
  is_doctor boolean default false,
  doctor_verification_status text default 'none', -- none | pending | verified
  created_at timestamptz default now()
);

-- 3. Sections — the topic categories (seeded below)
create table if not exists sections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  color text,
  is_sensitive boolean default false, -- true = show crisis banner on posts
  created_at timestamptz default now()
);

-- 4. Posts
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  section_id uuid references sections(id) on delete cascade,
  author_id uuid references profiles(id) on delete cascade,
  content text not null,
  is_doctor_answer boolean default false,
  created_at timestamptz default now()
);

-- 5. Comments
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  author_id uuid references profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now()
);

-- 6. Reports (moderation queue)
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null, -- 'post' | 'comment'
  target_id uuid not null,
  reporter_id uuid references profiles(id) on delete cascade,
  reason text,
  status text default 'open', -- open | reviewed | dismissed
  created_at timestamptz default now()
);

-- 7. Auto-create a profile row with a random handle whenever a new auth user signs in anonymously
create or replace function public.handle_new_user()
returns trigger as $$
declare
  adjectives text[] := array['quiet','gentle','calm','steady','soft','distant','hidden','warm','still','gray'];
  nouns text[] := array['wanderer','harbor','morning','river','path','ember','meadow','tide','hollow','light'];
begin
  insert into public.profiles (id, handle)
  values (
    new.id,
    adjectives[1 + floor(random() * array_length(adjectives, 1))::int] || '_' ||
    nouns[1 + floor(random() * array_length(nouns, 1))::int] || '_' ||
    floor(random() * 9000 + 1000)::text
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 8. Row Level Security
alter table profiles enable row level security;
alter table sections enable row level security;
alter table posts enable row level security;
alter table comments enable row level security;
alter table reports enable row level security;

-- Anyone signed in (including anonymous) can read sections/posts/comments
create policy "sections are readable by anyone signed in" on sections for select using (auth.role() = 'authenticated');
create policy "posts are readable by anyone signed in" on posts for select using (auth.role() = 'authenticated');
create policy "comments are readable by anyone signed in" on comments for select using (auth.role() = 'authenticated');
create policy "profiles are readable by anyone signed in" on profiles for select using (auth.role() = 'authenticated');

-- Users can only insert content as themselves
create policy "users can create their own posts" on posts for insert with check (auth.uid() = author_id);
create policy "users can create their own comments" on comments for insert with check (auth.uid() = author_id);
create policy "users can create reports" on reports for insert with check (auth.uid() = reporter_id);

-- Users can only edit/delete their own posts and comments
create policy "users can update their own posts" on posts for update using (auth.uid() = author_id);
create policy "users can delete their own posts" on posts for delete using (auth.uid() = author_id);
create policy "users can update their own comments" on comments for update using (auth.uid() = author_id);
create policy "users can delete their own comments" on comments for delete using (auth.uid() = author_id);

-- 9. Seed the starting sections
insert into sections (name, description, color, is_sensitive) values
  ('Rare Conditions', 'For people living with rare or hard-to-explain diagnoses', '#7F77DD', false),
  ('Addiction', 'A judgment-free space to talk about addiction and recovery', '#D85A30', true),
  ('Chronic Illness', 'Day-to-day life with long-term conditions', '#1D9E75', false),
  ('Mental Health', 'Anxiety, depression, and everything in between', '#D4537E', true)
on conflict do nothing;
