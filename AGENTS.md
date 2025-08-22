# Repository Guidelines

## Project Structure & Module Organization
- `src/index.js`: Express entry point and service bootstrap.
- `src/routes/`: HTTP routes (e.g., `auth.js`, `projects.js`, `posts.js`). Keep handlers thin.
- `src/services/`: Domain logic (OpenAI prompts, Reddit calls, cron jobs).
- `src/config/passport.js`: Reddit OAuth strategy and session serialization.
- `prisma/`: Prisma schema, migrations, and local SQLite DB (`dev.db`).
- `.env`: Local environment config (not committed).

## Build, Test, and Development Commands
- `npm install`: Install dependencies.
- `npm run dev`: Start with `nodemon` for hot reload on `src/index.js`.
- `npm start`: Start the server with Node.
- `npx prisma migrate dev`: Apply/create DB migrations against `DATABASE_URL`.
- `npx prisma generate`: Regenerate Prisma Client after schema changes.
- `npx prisma studio`: Inspect/edit the database via a local UI.

## Coding Style & Naming Conventions
- JavaScript (Node 18+). Use 2‑space indentation, single quotes, and semicolons.
- Classes: `PascalCase` (e.g., `MonitoringService`); variables/functions: `camelCase`.
- Files: routes are plural nouns (e.g., `posts.js`); services end with `Service.js`.
- Keep side effects (I/O, API calls) in `services/`; keep `routes/` focused on validation and orchestration.

## Testing Guidelines
- No automated test suite yet. Prefer Jest if adding tests.
- Quick manual check: `curl http://localhost:3000/` → "Hello World!".
- Auth-only endpoints require a session: start flow at `/auth/reddit` locally, then call `/api/*`.

## Commit & Pull Request Guidelines
- Commits: imperative and scoped, e.g., `feat(posts): draft post via OpenAI`.
- PRs include: clear description, linked issue, steps to run, migration notes, env changes, and sample requests/responses.

## Security & Configuration Tips
- Required env: `PORT`, `SESSION_SECRET`, `DATABASE_URL`, `OPENAI_API_KEY`, `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET`, `REDDIT_CALLBACK_URL`.
- Never commit `.env` or `prisma/dev.db`. Rotate keys if leaked. Limit logging of tokens.

## Architecture Overview
- Express app with Passport (Reddit OAuth), Prisma (SQLite), and service layer for OpenAI/Reddit integrations. `node-cron` runs monitoring in `MonitoringService` started from `src/index.js`.

