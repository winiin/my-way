# MY WAY — December 20 competition release checklist

This checklist is a release gate, not a claim that the items have already passed.

## P0 — Must work in the live demo

- [ ] Open the GitHub Pages URL in a fresh browser session.
- [ ] Switch RU → KZ → EN on the entry screen; verify the demo button and note update.
- [ ] Enter demo mode without registration.
- [ ] Confirm the demo badge/label is visible and the sample data is clearly fictional.
- [ ] Add, edit, and delete a transaction; refresh; confirm the change remains on the same device.
- [ ] Create a goal and add a contribution.
- [ ] Open Financial DNA and check its period, sample size, and limitations.
- [ ] Open Future Simulator with at least two sets of inputs; verify all three scenarios.
- [ ] Open every navigation item on desktop and mobile.
- [ ] Switch languages on every main screen and check headings, buttons, empty states, and errors.
- [ ] Download a JSON backup from the profile screen and confirm it contains the current app data.
- [ ] Install the PWA on one Android device or add it to the iOS Home Screen.
- [ ] Reload once online, then check the cached shell opens offline. Do not claim cloud data sync while offline.

## P1 — Cloud readiness (only after Supabase setup)

- [ ] Run `supabase/schema.sql` in the project.
- [ ] Configure only the Supabase project URL and public publishable/anon key.
- [ ] Confirm Auth redirect URLs include the production site.
- [ ] Register a test account and confirm the email if enabled.
- [ ] Add fictional data and confirm it persists after reload.
- [ ] Sign in on a second browser/device and confirm the same data appears.
- [ ] Create a second test account and verify it cannot read or overwrite the first account's row.
- [ ] Verify sign-out and session restoration.
- [ ] Do not use real bank statements or bank credentials for judging.

## P2 — Technical checks

- [x] `npm test`
- [x] `node --check app.js`
- [x] `node --check cloud-sync.js`
- [x] `node --check service-worker.js`
- [x] `node --check server.js`
- [ ] Verify the browser console has no uncaught errors.
- [ ] Verify there are no secret keys in tracked files.
- [ ] Verify the demo works even if the Supabase CDN or cloud project is unavailable.

## Automated verification record

- [x] Unit test suite passed in GitHub Actions on main commit `8fcd5d61ec32fa2df461f50a16eaaeef0708d499`.
- [x] JavaScript syntax checks passed, including the app, sync adapter, service worker, and server.
- [x] Manual transaction amount parsing has regression coverage for thousands separators, decimal commas, currency labels, and suffixes.
- [x] Server-side savings calculations have regression coverage for RU/KZ/EN examples and decimal rates.
- [ ] Live browser smoke tests and the iPhone Home Screen install still require a real-device check.

## Deployment and data-storage notes

- Supabase project is active; `public.user_data` has RLS enabled and owner-scoped SELECT/INSERT/UPDATE policies verified against `auth.uid()`.
- Supabase security advisor currently reports leaked-password protection as disabled. Enable it in Auth settings before opening real account registration broadly.
- The Render API service is on the free plan and has no persistent disk attached. Treat its local SQLite file as temporary; Supabase is the durable account-data path. Do not promise cross-device persistence through Render SQLite.

## P3 — Competition materials

- [ ] Record a 3–5 minute demo: demo entry → transaction → Financial DNA → goal → Future Simulator.
- [ ] Explain that the demo uses fictional data and local storage unless cloud setup is completed.
- [ ] Show the deterministic calculation assumptions; do not describe scenarios as guaranteed predictions.
- [ ] Include architecture, privacy boundaries, limitations, and the next development step.
- [ ] Add only real pilot results. If no pilot has been run, present the research protocol as planned work, not evidence.

## Release rule

Do not merge a release candidate solely because it parses. Complete the live browser smoke test on the actual GitHub Pages deployment and record any remaining issues.