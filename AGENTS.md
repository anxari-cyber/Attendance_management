# Agent notes

## Stack
- Next.js 14 App Router, TypeScript, React, PostgreSQL via `pg`.
- Plain CSS in `app/globals.css`; no component or ORM dependency.

## Conventions
- Route UI belongs in `app/`; API handlers in `app/api/`.
- Shared database and seed helpers belong in `lib/`.
- Use parameterized SQL and keep sample roster changes in attendance session JSON.
- Keep styling teal and responsive; label form controls accessibly.

## Run
- Install: `npm install`
- Development: `npm run dev`
- Build: `npm run build`
- No test script is configured.

## Decisions
- The requested change sets both seeded batch sizes to 10.
- Sample seeding runs only when a batch has no sessions; existing attendance is preserved.
- Attendance sessions include the persisted roster, avoiding separate student or batch tables.
