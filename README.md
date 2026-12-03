# TAP app (Expo SDK 58)

The mobile app for TAP — Talent Access Platform. See the workspace README one level up for running the API.

```bash
cp .env.example .env     # EXPO_PUBLIC_API_URL
npm install
npx expo start
npx tsc --noEmit && npx expo lint
```

## What's in it

- **Casting Board** — open calls across film, TV, OTT, music, modelling, theatre and ads; search and filter; apply with a note.
- **Talent** — artist directory with category/gender filters; full profiles with portfolio contact sheet, showreel and contact details (visible to casting accounts).
- **Academy** — courses, workshops and masterclasses from the three houses; reserve or cancel a seat.
- **Me** — artists: profile completeness, applications with status, portfolio uploads. Casting: company details, posted calls, applicants (shortlist / select / pass).

## Structure

Routes live in `src/app` (Expo Router), design-system primitives in `src/components/ui`, data hooks per domain in `src/features/*/api.ts`. Design rules: `../.claude/skills/tap-ui-design/SKILL.md`.
