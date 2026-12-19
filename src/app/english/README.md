# Lingo English-learning MVP

Open `/english` in the existing Next.js app. The demo works in guest mode without configuration: CEFR placement, lesson practice, vocabulary bookmarks, XP, and completed lesson IDs are saved in this browser's local storage.

## Enable accounts and cross-device sync

1. Create/use a Supabase project.
2. Apply `supabase/migrations/202612190001_english_learning.sql` in the Supabase SQL editor (or through the Supabase CLI).
3. Add the project's URL and **publishable/anon** key to `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
   ```

4. Configure Supabase Auth → URL Configuration to allow the app's origin and `/english` callback; enable email OTP/magic links and configure email delivery for production.
5. Restart Next.js. The profile control opens email-link sign-in. Authenticated progress syncs to `study_progress`; RLS limits each account to its own rows. Never put the service-role key in browser code or `NEXT_PUBLIC_*` variables.

## Curriculum / product notes

`curriculum.ts` is the initial, hand-curated CEFR A1–C2 content seed. Each level has six proposed units and mixed skill lesson examples. The placement quiz is deliberately labelled a short estimate, not a certified CEFR assessment: production placement should sample more questions across grammar, vocabulary, reading and listening, then adapt question difficulty and validate cut scores with learners/teachers. `daily_activity` and `vocabulary_reviews` provide the schema foundation for daily analytics and spaced-repetition scheduling; the current guest MVP schedules a small review queue from completed lessons and does not yet run a full SM-2 algorithm.
