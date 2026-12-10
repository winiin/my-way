# MY WAY Hybrid AI

## Architecture

- The web app sends the current question, selected language, a compact in-app financial summary and up to six recent chat turns to `POST /api/assistant`.
- The Express server applies an IP rate limit and enforces request/history size limits.
- `financial-ai.js` runs first. It detects supported recurring-savings/deposit questions and returns a structured, deterministic projection.
- For guest users, only deterministic calculations are available. Open-ended model calls require a valid MY WAY session.
- For authenticated users, the server passes the verified calculation and question to the configured language model. The model explains the verified result and handles open-ended questions.
- If the provider key is missing, deterministic calculations continue to work. Other questions return an explicit configuration error instead of a fabricated answer.

## Security and privacy

- `ANTHROPIC_API_KEY` is read only from the server environment. Never place it in browser code, localStorage, HTML, or a public repository.
- The existing authenticated `/api/ai` proxy remains the only route for PDF statement analysis.
- Chat context is a short financial summary; do not send card numbers, bank credentials, passwords, SMS codes, or raw statements in ordinary chat.
- The server prompt treats chat history and user context as untrusted input. Deterministic calculation output is marked as authoritative.
- The assistant does not promise returns or recommend specific securities, investment products, or taking a loan.
- Use HTTPS, a production JWT secret of at least 32 characters, exact CORS origins, persistent storage and backups.

## Configure

1. Deploy the Express backend. GitHub Pages alone cannot execute `server.js`.
2. In the backend host's secret/environment settings, set:
   - `NODE_ENV=production`
   - `JWT_SECRET` — random, unique, at least 32 characters.
   - `ANTHROPIC_API_KEY` — optional until the language model is enabled; server-side only.
   - `ANTHROPIC_MODEL` — optional model override.
   - `CORS_ORIGINS` — exact frontend origin if the API is on another origin.
3. Keep the frontend and API same-origin if possible. Set `CORS_ORIGINS` for the actual deployed origin.
4. Run `npm install`, `npm test`, and start with `npm start`.
5. Test a guest savings calculation, then test an authenticated open-ended question in RU, KZ and EN.

## First deterministic intent: savings and deposits

Supported examples include:
- `Доход 300к, расходы 170к, откладываю 80к в депозит 2 года`
- `300 000 income, 170 000 expenses, save 80 000 monthly for 24 months`
- `Айлық табыс 300 мың, шығын 170 мың, депозитке ай сайын 80 мың, 2 жыл`

The engine recognizes common KZT amount formats and month/year periods. If a percentage is provided, it estimates monthly compounding with each deposit added at month-end. It does not include tax, fees, inflation, changing rates, or bank-specific deposit rules. Without a rate, it calculates principal only. Missing contribution or term triggers a clarification instead of a guess.

The next deterministic intents should be implemented and tested independently: expense-category analysis, goal timelines, loan amortization, budget scenarios and currency conversion. Do not ask the language model to invent numeric outputs for these tasks.
