# Deployment notes

## Current hosting
The public demo is hosted on GitHub Pages and runs as a static PWA. GitHub Pages does not execute `server.js`, so Express endpoints and SQLite account sync are not available there.

## Optional Express API deployment
If using the legacy Express/SQLite backend instead of Supabase:
- Deploy the Node service on a host that supports persistent storage.
- Configure `NODE_ENV=production`.
- Set `JWT_SECRET` to a cryptographically random value of at least 32 characters.
- Set `CORS_ORIGINS` to the exact frontend origin(s), comma-separated.
- Set `DB_PATH` to a file path on a persistent disk/volume.
- Set `ANTHROPIC_API_KEY` only if server-side AI is enabled.
- Use HTTPS and test account isolation before storing any personal data.

SQLite on an ephemeral filesystem will lose data when the host replaces the instance. Do not deploy the backend without a persistent disk and backup plan.

## Payments
The current payment endpoints are a test simulation only and are disabled when `NODE_ENV=production`. No real payment provider is integrated.
