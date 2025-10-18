# Supabase setup

1. Auth: Email OTP (magic link) enabled.
2. Storage: create bucket `public` (public read allowed).
3. Run `schema.sql` then `policies.sql` in the SQL Editor.
4. Set app env:
   - EXPO_PUBLIC_SUPABASE_URL
   - EXPO_PUBLIC_SUPABASE_ANON_KEY
5. Turn on RLS (the scripts do this).

Optional:
- Realtime on `posts`, `likes`, `comments` for live updates.
- Edge Functions for moderation / notifications.
