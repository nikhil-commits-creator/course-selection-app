# Course Selection App: working rules

Unofficial 4-year course planner for Katy ISD high schoolers (grades 9-12). Plan: `plan.md`. Launch target: Feb 2, 2027.

## Who does what
- Rohan: UI and front end (the prototype is `courseindex.html`, served at `/` for now).
- Nikhil: plan logic, database, accounts.
- One branch per task, merge through pull requests, the other person reads each one.

## Stack
- Next.js 16 (App Router, `src/`), TypeScript, Tailwind. Hosting on Vercel.
- Neon Postgres (`pg`, pooled `DATABASE_URL`) and Neon Auth (Better Auth via `@neon/auth`).
- `neon.ts` declares the Neon services. After cloning: `npm i -g neon@latest`, then `neon env pull` for `.env.local`. Generate `NEON_AUTH_COOKIE_SECRET` with `openssl rand -base64 32`.

## Rules
- Never commit secrets, `.env*` (except `.env.example`), transcripts, student data or catalog PDFs. Put private files in `private/` (git ignores it).
- Course levels are only ACA, KAP, AP, DC. GPA points: AP and KAP 5.0, DC 4.5, ACA 4.0; each letter grade down is minus 1.0; a failed course earns no credit; GPA is per semester.
- Parents and students can both view and edit a plan; there is no approval step.
- Transcript text is parsed in the browser and never stored or sent to an AI service (Gemini's terms forbid apps used by under-18s).
- `cacheComponents` is on: read the session or request data only inside a `<Suspense>` boundary, and do not export `dynamic`.
- Check the session in every route handler and server action; do not rely on the redirect alone.
- LVHS courses are data rows (tagged), not code, so they can be added on Feb 1.
- Read `node_modules/next/dist/docs/` before writing Next.js code.
