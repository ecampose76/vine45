-- Vine45 Supabase schema (updated 2026-12-14 for the current catalog:
-- 18 series / 53 modules / 131 lessons; Cabernet Sauvignon is the one
-- fully-written, published course).
--
-- Run order: schema.sql first, then seed.sql (see SETUP.md).
-- Idempotent where possible: safe to re-run in the SQL editor.
-- Assumes a fresh project (or one where the 2026-12-12 draft schema was
-- never applied). If that draft WAS applied, see the migration note at
-- the bottom before running.
--
-- Design: lesson METADATA (lessons) is public so the streaming shell can
-- browse titles/thumbnails/durations signed-out, while lesson BODIES
-- live in lesson_content behind tier gating. Splitting the two is what
-- makes that possible -- RLS hides whole rows, so a single lessons
-- table mixing metadata + body would hide premium titles too.
-- Quiz answers live in quiz_answers with no client read path at all;
-- grading goes through the grade_quiz_question() RPC below.
-- Audio lives in the private 'audio' storage bucket at
-- <course-id>/<file>.mp3; storage policies mirror the content tiers.

create extension if not exists pgcrypto;

-- Tables ------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  is_premium boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id text primary key,               -- slug, e.g. 'cabernet-sauvignon'
  title text not null,
  title_parts jsonb not null default '[]'::jsonb,  -- two-tone headline, e.g. ["Cabernet","Sauvignon"]
  row_name text not null,            -- catalog category, e.g. 'Grape Varieties'
  row_sort_order int not null default 0,           -- category order (catalog rowOrder)
  level text not null,               -- Beginner / Beginner+ / Intermediate / All levels / Professional
  tier text not null check (tier in ('free', 'premium')),
  artwork text,                      -- e.g. 'assets/series/cabernet-sauvignon.jpg'
  synopsis text,
  outcomes jsonb not null default '[]'::jsonb,     -- array of strings
  narrator jsonb,                    -- {key, voiceId, speed, description} (voices.js roster)
  featured boolean not null default false,
  trending_rank int,                 -- 1..5 for the Trending rail, else null
  start_here_rank int,               -- 1..n for the Start Here rail, else null
  sort_order int not null default 0, -- position in catalog order
  status text not null default 'placeholder'
    check (status in ('placeholder', 'draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.modules (
  id text primary key,               -- slug, e.g. 'cabernet-sauvignon-m1'
  course_id text not null references public.courses (id) on delete cascade,
  title text not null,               -- e.g. 'Understand it', 'Where it lives', 'At the table'
  sort_order int not null default 0
);

-- Lesson metadata only -- public. No body text here, ever.
create table if not exists public.lessons (
  id text primary key,               -- slug, e.g. 'cabernet-sauvignon-l1'
  module_id text not null references public.modules (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  title text not null,
  type text not null check (type in ('read', 'quiz', 'video')),
  minutes int not null default 6,
  image text,                        -- thumbnail, e.g. 'assets/lessons/cabernet-sauvignon-l1.jpg'
  video jsonb,                       -- legacy {title, duration, artwork}; no video in the MVP
  capstone boolean not null default false,  -- final "Sell it" lesson of the series
  hook text,                         -- optional one-line teaser under the title (public: keep it spoiler-light)
  position int not null default 0,   -- 1..n within the course
  sort_order int not null default 0, -- 0..n within the module
  status text not null default 'placeholder'
    check (status in ('placeholder', 'draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Lesson bodies -- gated by RLS (see policies below).
-- One row per written lesson; placeholder lessons have no row here.
create table if not exists public.lesson_content (
  lesson_id text primary key references public.lessons (id) on delete cascade,
  body jsonb not null default '[]'::jsonb,       -- legacy reading paragraphs (array of strings)
  sections jsonb not null default '[]'::jsonb,   -- [{heading, paragraphs[], visual?{type,...}}]
  callout jsonb,                                 -- {label, text}
  taste_this text,                               -- "Taste this" prompt
  takeaways jsonb not null default '[]'::jsonb,  -- array of strings
  audio_path text,                               -- bucket-relative: '<course-id>/<file>.mp3'
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id text primary key,               -- deterministic slug, e.g. 'cabernet-sauvignon-l14-q1'
  lesson_id text not null references public.lessons (id) on delete cascade,
  question text not null,
  options jsonb not null,            -- array of strings
  sort_order int not null default 0
);

-- Answers are kept apart so clients can never read them through RLS.
-- No select policy and no grant for anon/authenticated (see below);
-- grading happens only via grade_quiz_question().
create table if not exists public.quiz_answers (
  question_id text primary key references public.quiz_questions (id) on delete cascade,
  answer_index int not null check (answer_index >= 0),
  explanation text                   -- the catalog's `why`
);

create table if not exists public.enrollments (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null references public.lessons (id) on delete cascade,
  completed_at timestamptz not null default now(),
  score int,                         -- quiz score when the lesson is a quiz, else null
  primary key (user_id, lesson_id)
);

create table if not exists public.my_list (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null references public.courses (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

-- Upgrade path if an earlier draft of these tables already exists.
alter table public.profiles add column if not exists updated_at timestamptz not null default now();
alter table public.courses add column if not exists outcomes jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists narrator jsonb;
alter table public.courses add column if not exists row_sort_order int not null default 0;
alter table public.courses add column if not exists start_here_rank int;
alter table public.lessons add column if not exists course_id text references public.courses (id) on delete cascade;
alter table public.lessons add column if not exists image text;
alter table public.lessons add column if not exists capstone boolean not null default false;
alter table public.lessons add column if not exists hook text;
alter table public.lessons add column if not exists position int not null default 0;
alter table public.lessons add column if not exists created_at timestamptz not null default now();
alter table public.lessons add column if not exists updated_at timestamptz not null default now();
-- Bodies moved to lesson_content; drop the draft columns if present.
alter table public.lessons drop column if exists body;
alter table public.lessons drop column if exists takeaways;
alter table public.lesson_progress add column if not exists score int;

create index if not exists modules_course_idx on public.modules (course_id, sort_order);
create index if not exists lessons_module_idx on public.lessons (module_id, sort_order);
create index if not exists lessons_course_idx on public.lessons (course_id, position);
create index if not exists quiz_questions_lesson_idx on public.quiz_questions (lesson_id, sort_order);
create index if not exists lesson_progress_user_idx on public.lesson_progress (user_id);
create index if not exists enrollments_user_idx on public.enrollments (user_id);
create index if not exists my_list_user_idx on public.my_list (user_id);

-- Helpers -----------------------------------------------------------------

-- True when the signed-in user has a premium profile. Security definer so
-- policies (including storage policies) can check profiles without
-- depending on the caller's own RLS view; it only ever reveals the
-- caller's own premium flag.
create or replace function public.is_premium_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.is_premium from public.profiles p where p.id = auth.uid()),
    false
  );
$$;

-- True when the caller may read bodies/questions for this lesson:
-- the lesson is published and its course is free, or the caller is premium.
create or replace function public.can_read_lesson(p_lesson_id text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.lessons l
    join public.courses c on c.id = l.course_id
    where l.id = p_lesson_id
      and l.status = 'published'
      and (c.tier = 'free' or public.is_premium_user())
  );
$$;

-- Grade one quiz answer server-side. Returns whether the choice was
-- correct plus the explanation, but never the answer index itself.
-- (Educational quizzes: a determined user can retry options. That is
-- accepted -- this keeps answers out of the client bundle/API, it is
-- not exam security.)
create or replace function public.grade_quiz_question(p_question_id text, p_choice int)
returns table (correct boolean, explanation text)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  return query
  select (a.answer_index = p_choice), a.explanation
  from public.quiz_answers a
  join public.quiz_questions q on q.id = a.question_id
  where a.question_id = p_question_id
    and public.can_read_lesson(q.lesson_id);
end;
$$;

revoke all on function public.is_premium_user() from public;
revoke all on function public.can_read_lesson(text) from public;
revoke all on function public.grade_quiz_question(text, int) from public;
grant execute on function public.is_premium_user() to anon, authenticated;
grant execute on function public.can_read_lesson(text) to anon, authenticated;
grant execute on function public.grade_quiz_question(text, int) to anon, authenticated;

-- Triggers ----------------------------------------------------------------

-- Auto-create a profile row when a user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Privilege-escalation guard: is_premium may only change from a trusted
-- context (SQL editor / service role -- e.g. Stripe webhook later),
-- never from a client role. Column privileges below are the first line;
-- this trigger is the backstop if grants are ever loosened.
-- NOTE: deliberately NOT security definer -- current_user must reflect
-- the caller's role ('authenticated' via PostgREST, 'postgres' in the
-- SQL editor, 'service_role' for server-side writes).
create or replace function public.guard_profile_premium()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.is_premium is distinct from old.is_premium
     and current_user not in ('postgres', 'service_role', 'supabase_admin') then
    raise exception 'is_premium can only be changed by the server';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists guard_profile_premium on public.profiles;
create trigger guard_profile_premium
  before update on public.profiles
  for each row execute function public.guard_profile_premium();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists touch_courses on public.courses;
create trigger touch_courses
  before update on public.courses
  for each row execute function public.touch_updated_at();

drop trigger if exists touch_lessons on public.lessons;
create trigger touch_lessons
  before update on public.lessons
  for each row execute function public.touch_updated_at();

drop trigger if exists touch_lesson_content on public.lesson_content;
create trigger touch_lesson_content
  before update on public.lesson_content
  for each row execute function public.touch_updated_at();

-- Row Level Security ------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_content enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.my_list enable row level security;

-- Catalog metadata is public (the streaming shell browses without login).
drop policy if exists "courses are public" on public.courses;
create policy "courses are public" on public.courses
  for select using (true);

drop policy if exists "modules are public" on public.modules;
create policy "modules are public" on public.modules
  for select using (true);

drop policy if exists "lesson metadata is public" on public.lessons;
create policy "lesson metadata is public" on public.lessons
  for select using (true);

-- Bodies and quiz questions follow the tier gate. No insert/update/delete
-- policies: catalog writes happen via SQL editor / service role only.
drop policy if exists "lesson content follows tier" on public.lesson_content;
create policy "lesson content follows tier" on public.lesson_content
  for select using (public.can_read_lesson(lesson_id));

drop policy if exists "quiz questions follow tier" on public.quiz_questions;
create policy "quiz questions follow tier" on public.quiz_questions
  for select using (public.can_read_lesson(lesson_id));

-- No policy on quiz_answers at all: RLS denies every client read, and
-- the grants below remove table access entirely. Service role bypasses
-- both, which is how seed.sql and grade_quiz_question() reach it.

-- Users manage only their own rows.
drop policy if exists "own profile" on public.profiles;
drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "insert own profile" on public.profiles;
create policy "insert own profile" on public.profiles
  for insert with check (auth.uid() = id and is_premium = false);

drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own enrollments" on public.enrollments;
create policy "own enrollments" on public.enrollments
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own progress" on public.lesson_progress;
create policy "own progress" on public.lesson_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own my_list" on public.my_list;
create policy "own my_list" on public.my_list
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Grants ------------------------------------------------------------------
-- Explicit, so behavior does not depend on Supabase default privileges.
-- RLS still applies on top of every grant below.
revoke all on public.profiles, public.courses, public.modules, public.lessons,
  public.lesson_content, public.quiz_questions, public.quiz_answers,
  public.enrollments, public.lesson_progress, public.my_list
  from anon, authenticated;

grant select on public.courses, public.modules, public.lessons,
  public.lesson_content, public.quiz_questions
  to anon, authenticated;

-- Profiles: clients may read their row, create it (fallback if the
-- signup trigger has not run), and update display_name ONLY. There is
-- deliberately no UPDATE grant on is_premium -- that, plus the guard
-- trigger, is what prevents self-upgrading to premium.
grant select on public.profiles to authenticated;
grant insert (id, display_name) on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

grant select, insert, update, delete
  on public.enrollments, public.lesson_progress, public.my_list
  to authenticated;

-- quiz_answers: no grant to anon/authenticated, on purpose.

-- Storage: private audio bucket -------------------------------------------
-- Path convention: <course-id>/<file>.mp3
-- (e.g. cabernet-sauvignon/cabernet-sauvignon-l1.mp3). The first folder
-- is the course slug, which is how the policies below find the tier.
-- Signed URLs (createSignedUrl) require the select policies to pass.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('audio', 'audio', false, 52428800, array['audio/mpeg'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Free-course audio: anyone may read (signed URL or direct object read).
drop policy if exists "audio: free courses public read" on storage.objects;
create policy "audio: free courses public read" on storage.objects
  for select using (
    bucket_id = 'audio'
    and exists (
      select 1 from public.courses c
      where c.id = (storage.foldername(name))[1]
        and c.tier = 'free'
    )
  );

-- Premium-course audio: signed-in premium profiles only.
drop policy if exists "audio: premium courses premium read" on storage.objects;
create policy "audio: premium courses premium read" on storage.objects
  for select using (
    bucket_id = 'audio'
    and exists (
      select 1 from public.courses c
      where c.id = (storage.foldername(name))[1]
        and c.tier = 'premium'
    )
    and public.is_premium_user()
  );

-- No client insert/update/delete policies on storage.objects: uploads
-- happen via the dashboard or service role only.

-- Migration note ----------------------------------------------------------
-- If the 2026-12-12 draft schema was already applied to this project,
-- quiz_questions.id / quiz_answers.question_id are uuid there but text
-- here (deterministic slugs make seed.sql re-runnable). Before running
-- this file in that case, drop the two quiz tables (they only ever held
-- placeholder data):
--   drop table if exists public.quiz_answers;
--   drop table if exists public.quiz_questions;
-- Everything else above upgrades in place.
