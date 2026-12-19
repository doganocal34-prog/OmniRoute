-- Lingo English-learning MVP. Apply with Supabase CLI or SQL editor.
create table if not exists public.study_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  level text not null default 'A1' check (level in ('A1','A2','B1','B2','C1','C2')),
  xp integer not null default 0 check (xp >= 0),
  streak integer not null default 0 check (streak >= 0),
  completed_lessons text[] not null default '{}',
  saved_words text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null default current_date,
  minutes_studied integer not null default 0 check (minutes_studied >= 0),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  lessons_completed text[] not null default '{}',
  primary key (user_id, activity_date)
);

create table if not exists public.vocabulary_reviews (
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id text not null,
  due_at timestamptz not null default now(),
  interval_days integer not null default 0 check (interval_days >= 0),
  ease_factor numeric(4,2) not null default 2.50 check (ease_factor >= 1.30),
  repetitions integer not null default 0 check (repetitions >= 0),
  last_rating smallint check (last_rating between 0 and 3),
  primary key (user_id, word_id)
);

alter table public.study_progress enable row level security;
alter table public.daily_activity enable row level security;
alter table public.vocabulary_reviews enable row level security;

drop policy if exists "Users manage their own progress" on public.study_progress;
create policy "Users manage their own progress" on public.study_progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage their own activity" on public.daily_activity;
create policy "Users manage their own activity" on public.daily_activity for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage their own vocabulary reviews" on public.vocabulary_reviews;
create policy "Users manage their own vocabulary reviews" on public.vocabulary_reviews for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
