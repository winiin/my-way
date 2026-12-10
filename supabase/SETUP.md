# Supabase setup for MY WAY

The cloud adapter is included, but cloud sync remains disabled until a Supabase project is configured.

## 1. Create the project

Create a Supabase project and keep its database password private. In **Project Settings → API**, copy:
- Project URL
- Publishable key (or legacy anon/public key)

Never use or share the `service_role` / secret key in the browser, GitHub, screenshots, or chat.

## 2. Create the table and security rules

Open **SQL Editor**, run the contents of `supabase/schema.sql`, and confirm that `user_data` has Row Level Security enabled. Each authenticated user is restricted to their own row by `auth.uid() = user_id`.

## 3. Configure the frontend

Edit `supabase-config.js`:
- Set `url` to your project URL.
- Set `anonKey` to your publishable/anon key.

These two values are public client configuration. Security comes from Auth + RLS, not from hiding the anon key.

## 4. Configure Auth URLs

In **Authentication → URL Configuration**:
- Site URL: `https://winiin.github.io/my-way/`
- Add the same URL to the allowed redirect URLs.
- Keep email confirmation enabled for real accounts. For a supervised judging demo, use a dedicated test account.

## 5. Verify before real use

1. Register a test account.
2. Sign in on a second browser/device.
3. Add a fictional transaction and goal.
4. Refresh both sessions and verify data appears on both.
5. Sign out and verify the account cannot access the previous session.
6. Test that a second account cannot read or update the first account's row.

Do not upload real bank statements or bank login credentials during the competition pilot. The app's cloud sync stores the current application data JSON for the signed-in user; it is not a bank connection.
