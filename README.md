# HyvesVibe — een vriendelijke social app (Expo + Supabase)

Minimalistische social app gericht op vriendschap, updates en leuke momenten. Klaar om te bouwen met EAS en te publiceren in de app stores.

## Belangrijkste features (MVP)
- Magic‑link login (e‑mail)
- Profielen (naam, bio, avatar, privé/public)
- Vriendschappen (verzoeken, accepteren)
- Posts met tekst + afbeelding, zichtbaarheid per post (public/friends)
- Feed (eigen + vrienden) via Postgres functie
- Likes & comments (basis)
- Meldingen (later via Supabase Realtime)
- Eenvoudige moderatie: posts/gebruikers kunnen worden gerapporteerd/verborgen

## Snel starten
1) Maak een Supabase project aan en zet `EXPO_PUBLIC_SUPABASE_URL` en `EXPO_PUBLIC_SUPABASE_ANON_KEY` in een `.env` of via app config.
2) Voer de SQL in `./supabase/schema.sql` en `./supabase/policies.sql` uit in de SQL editor.
3) Maak storage bucket `public` aan met public read.
4) `npm i` en `npm run start`

### Bouwen & publiceren
- iOS/Android builds via EAS: `npx expo install expo-dev-client && eas build -p ios -p android`
- App Store/Play Store: maak store listings, app privacy, screenshots, en upload de builds.
- Juridisch/compliance: privacyverklaring, gebruiksvoorwaarden, moderatiebeleid, meldingskanaal voor misbruik.

## Mapstructuur
```
app/
  App.tsx
  lib/supabase.ts
  screens/*.tsx
  components/*.tsx
supabase/
  schema.sql
  policies.sql
  README.md
```

## Roadmap (na MVP)
- Stories (tijdelijke posts), DMs, groepen
- Realtime feed updates, push notificaties
- Content‑moderation tooling (Trust & Safety)
- Exporteer je data (GDPR)
