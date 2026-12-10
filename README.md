# MY WAY — Financial Decision Intelligence

MY WAY is a multilingual financial-literacy and personal money-management web app, designed to help users understand spending patterns, set savings goals, and explore transparent what-if scenarios.

**Live demo:** https://winiin.github.io/my-way/

## Current product modules

- Dashboard and transaction tracking
- Cards and deposit planning
- Statistics and category breakdowns
- Goals and progress tracking
- Financial DNA: explainable analysis of user-entered transactions
- Future Simulator: deterministic savings scenarios with explicit assumptions
- Habits, tasks, mini-games, learning, and rewards
- Russian, Kazakh, and English interface
- Installable PWA shell with a basic offline app cache
- Fictional demo mode for judges and first-time visitors

## Try the product

Open the live site and choose **Explore demo without signing up**. The demo uses fictional sample data and stores edits only in the current browser on the current device. Do not enter real bank credentials, full card numbers, or private bank statements into the public demo.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm start
```

Open http://localhost:3000.

## Cloud accounts and sync

The Supabase adapter and SQL schema are included as an optional cloud-storage path. Cloud accounts become active only after following the setup guide in `supabase/SETUP.md` and configuring the public project URL plus publishable/anon key in `supabase-config.js`. Until then, the no-signup demo and local browser accounts remain device-local. Never put a `service_role` key in frontend code.

## Data and deployment status

- GitHub Pages is a static host. It does not run the Express backend.
- Without a configured cloud provider, user data is stored locally in the browser and does not sync between devices.
- The optional Express/SQLite backend is a separate deployment target and must be configured with a strong `JWT_SECRET`, HTTPS, restricted CORS, persistent database storage, and a backup plan before public use.
- The AI proxy requires a configured server-side provider key and an authenticated API session. Provider keys must never be entered into browser storage or committed to this repository.
- Payment endpoints are test-mode only. MY WAY does not currently process real payments.

## Financial calculation boundaries

Financial DNA analyzes only valid transactions entered by the user in the selected period. The Future Simulator uses fixed monthly contributions and a 0% interest assumption. Neither feature predicts guaranteed outcomes or provides investment, credit, or tax advice.

## Development

```bash
npm test
```

See `docs/COMPETITION_ROADMAP.md`, `docs/RESEARCH_PROTOCOL.md`, and `docs/DEC20_RELEASE_CHECKLIST.md` for the competition scope and validation plan.
