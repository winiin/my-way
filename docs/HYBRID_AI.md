# MY WAY Hybrid AI

## Request flow

1. The browser sends the question, selected language, short financial summary and recent chat turns to `POST /api/assistant`.
2. The server authenticates the user, applies a per-IP request limit and validates payload sizes.
3. `financial-ai.js` attempts deterministic calculations first. A supported savings/deposit question produces a structured calculation with explicit assumptions.
4. When `ANTHROPIC_API_KEY` is configured, the server sends the question and verified calculation to the language model. The model explains the result and handles open-ended questions.
5. If the model key is not configured, supported deterministic calculations still work. Other questions return an explicit service-unavailable message; the app does not invent a fallback answer.

## Security

- The provider key belongs only in the server environment as `ANTHROPIC_API_KEY`. Never put it in `app.js`, HTML, localStorage, a public repository, or a browser request.
- Browser BYOK key entry has been removed from the AI chat and PDF flow.
- `/api/assistant` and `/api/ai` require a server-issued bearer token.
- Set a unique, high-entropy `JWT_SECRET` in production. The server refuses to start in production without it.
- Set `CORS_ORIGINS` to the exact deployed frontend origin if the frontend and API are on different origins. Same-origin hosting is preferred.
- Request JSON is capped at 1 MB; assistant prompts and chat history are separately capped; the assistant has a basic rate limit.
- Only a compact financial summary is sent for chat context. Do not send full card numbers, passwords, bank login details, or unredacted bank statements as chat context.

## Configure deployment

1. Deploy the Node server (Node.js 18+). GitHub Pages is static hosting and cannot run `server.js`; the assistant will not be live on the current GitHub Pages URL by itself.
2. Configure environment variables using the hosting provider's secret manager:
   - `NODE_ENV=production`
   - `JWT_SECRET` — a long random secret, unique to this deployment.
   - `ANTHROPIC_API_KEY` — the provider key, stored server-side only.
   - `ANTHROPIC_MODEL` — optional model override.
   - `CORS_ORIGINS` — exact frontend origin(s), only if cross-origin.
3. Install dependencies and run `npm start`.
4. Serve the frontend and API from the same origin where possible. Confirm registration/login, `/api/me`, and `/api/assistant` work over HTTPS.
5. Run `npm test` and perform a browser test with RU, KZ and EN.

## Current calculation scope

The first deterministic intent is a regular monthly savings/deposit projection. It understands common RU phrases and basic EN labels, recognizes KZT amounts such as `80к` and `80 000`, and supports periods in months/years. If a rate is included, it estimates monthly compounding with deposits at month-end. The result excludes taxes, fees, inflation and rate changes. This is an estimate, not a bank quote or guarantee.

The engine asks for missing inputs rather than silently inventing a term or contribution. More intents (budget, loan amortization, goal planning, expense analysis and currency conversion) should be added as separate deterministic functions with unit tests before being exposed to the language model.
