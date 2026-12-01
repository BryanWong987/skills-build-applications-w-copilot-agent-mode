# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Replace placeholder capability cards with route-specific React components that use the shared API client, preserve loading/empty/error states, and keep rendering concerns out of the API and data layers.
- Logic tier decision: Implement Express route handlers and service functions for the four API capabilities, validate IDs and request bodies, return deliberate 4xx responses, and keep database queries in the service layer.
- Data tier decision: Complete the Mongoose schemas for User, Team, Activity, and Workout, then make seed operations preserve sentinel data and update existing seeded users without duplicating records.
- Activity tracking approach: Require valid existing user and team IDs plus a valid activity type and positive minutes; calculate points and set occurredAt when creating an activity, and return deliberate 4xx responses for missing or malformed references.
- Team management approach: Require a name and mascot for each team, default members to an empty array, and accept submitted member IDs for team creation.
- Leaderboard approach: Aggregate activity points by team, sort totals from highest to lowest, and assign a 1-based rank to every leaderboard entry.
- Workout suggestions approach: Find the user by email, infer the user's preferred focus from fitnessGoal or recent activity type, select a matching seeded workout, and explain the match in the reason. Return 404 for unknown users.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend`
  - Baseline: 4 schema-validation tests fail, while the representative seed/idempotency test passes.
  - Meaning: Mongoose validation and required fields are missing or incomplete.
- API command: `npm run test:api --prefix octofit-tracker/backend`
  - Baseline: all 4 API capability tests fail.
  - Meaning: activity/team validation is not implemented, leaderboard aggregation is missing, and workout selection is not user-specific.
- Frontend command: `npm test --prefix octofit-tracker/frontend`
  - Baseline: all 15 presentation tests fail.
  - Meaning: routes still render the implementation placeholder instead of fetched data and accessible loading, empty, and failure states.
- Backend build command: `npm run build --prefix octofit-tracker/backend`
  - Baseline: passes.
  - Meaning: the starter compiles, so implementation failures are behavioral rather than broad TypeScript build errors.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend`
  - Baseline: passes.
  - Meaning: the starter compiles and production-bundles successfully, so contract failures are runtime rendering/API integration issues.
