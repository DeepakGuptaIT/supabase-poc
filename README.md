# Supabase POC

A small proof-of-concept repository for using Supabase from Node.js with env-based configuration, auth examples, and reusable `src/` modules.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the example environment file:
   ```bash
   copy .env.example .env
   ```

3. Open `.env` and update the values:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (optional)
   - `AUTH_TEST_EMAIL` / `AUTH_TEST_PASSWORD` (recommended for auth examples)

4. Keep `.env` out of source control. This repo already ignores it via `.gitignore`.

## Available scripts

- `npm start` — run the root POC script in `src/index.js`
- `npm run no-auth` — run the public anon-key example in `examples/no-auth.js`
- `npm run with-auth` — run the Supabase Auth example in `examples/with-auth.js`
- `npm run auth` — run the standalone auth login script in `auth.js`
- `npm run query-auth` — run `queryWithAuth.js` and fetch data with an authenticated client

## Project structure

- `index.js` — root entrypoint using `src/` modules
- `auth.js` — standalone auth signup/login example
- `queryWithAuth.js` — example of using an auth token with Supabase client
- `src/config.js` — loads required env variables with `dotenv`
- `src/supabaseClient.js` — creates anon, auth, and service-role Supabase clients
- `src/dbOperations.js` — reusable database operations for testing and data insertion
- `examples/` — ready-to-run example scripts
- `schema.sql` — example schema for users, products, orders, and order_products

## Notes

- The project uses the `src/` folder for shared library code and keeps entrypoint scripts at the repo root.
- The `.env.example` file shows the required values; do not commit your real `.env` file.
- If you need to recreate tables, use `schema.sql` in your Supabase SQL editor.

## Supabase dashboard

Open the dashboard for this project at:

`https://supabase.com/dashboard/project/twbwutzbggtffmueqxdc/editor/17605?schema=public`
