# Supabase POC Flow and Concepts

This file explains the proof-of-concept flow, the key Supabase concepts used, and how to test the project locally.

## Goal

The POC demonstrates a simple Node.js application using Supabase to:

- connect using environment variables
- run public `anon` access queries
- sign in using Supabase Auth
- query data with an authenticated client
- use reusable service modules from `src/`

## Supabase Concepts Covered

### 1. Supabase Project URL and Keys

- `SUPABASE_URL` is the HTTP endpoint for your Supabase project.
- `SUPABASE_ANON_KEY` is the public anonymous key used for client-side or public queries.
- `SUPABASE_SERVICE_ROLE_KEY` is a restricted server-side key with elevated database permissions. It is optional and should never be exposed in client code.

### 2. Authenticated vs. Anonymous Access

- `anonClient` uses the anonymous key for open requests.
- Authenticated requests require signing in and attaching a bearer token to the Supabase client.
- Examples in `examples/with-auth.js` and `queryWithAuth.js` show how to sign in and query data with an auth token.

### 2.1 Anon vs Auth Client Comparison

- `anonClient`
  - uses `SUPABASE_ANON_KEY`
  - best for public or non-sensitive reads
  - limited by RLS policies and public permissions
- `authClient`
  - uses a user bearer token from Supabase Auth
  - supports per-user access control
  - can access row-level security protected data when allowed

### 3. Reusable Shared Modules

The `src/` folder contains reusable modules:

- `src/config.js` — loads `.env` values via `dotenv` and validates required configuration.
- `src/supabaseClient.js` — exports the anonymous Supabase client and helpers for auth-based or service-role clients.
- `src/dbOperations.js` — contains sample operations such as test connection, inserting sample data, and fetching order relations.
- `src/index.js` — the main POC entrypoint that ties the shared modules together.

### 4. Database Schema

The schema in `schema.sql` includes:

- `users`
- `products`
- `orders`
- `order_products`

This schema demonstrates a basic user/product/order relationship with a many-to-many join table.

## POC Flow

1. Load environment variables from `.env`.
2. Create a Supabase anonymous client using `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
3. Run a connection test against the `users` table.
4. Insert sample user and product rows.
5. Run a relational query to fetch `orders` with user and product details.
6. Optionally run auth sign-in tests using `AUTH_TEST_EMAIL` and `AUTH_TEST_PASSWORD`.

## How to Test Locally

### 1. Prepare environment

- Copy `.env.example` to `.env`
- Fill in your Supabase project values

### 2. Install dependencies

```bash
npm install
```

### 3. Run the primary POC flow

```bash
npm start
```

This runs `src/index.js` and executes the shared flow of test connection, sample insert, and relational read.

### 4. Run the no-auth example

```bash
npm run no-auth
```

This demonstrates anonymous client usage and reading data without user authentication.

> Note: `no-auth.js` uses the anon key, so the target table must allow public access. Disable row-level security (RLS) for the `users` table or add a public policy before running this example.
>
> Example dashboard URL:
> `http://supabase.com/dashboard/project/twbwutzbggtffmueqxdc/auth/policies?search=users&schema=public`

### 5. Run the auth example

```bash
npm run with-auth
```

This demonstrates Supabase Auth signup / sign-in and runs an authorized query.

### 6. Run the auth query example

```bash
npm run query-auth
```

This example reads `AUTH_TEST_EMAIL` and `AUTH_TEST_PASSWORD` from `.env`, signs in, and fetches data with an authenticated client.

### 7. Run the REST API example

```bash
npm run rest-api
```

This demonstrates making direct HTTP requests to the Supabase REST API endpoint (`/rest/v1/`). No SDK is used—requests are made via raw HTTP with proper headers. Includes examples for fetching all products, fetching by ID, and creating new products.

## Important Notes

- Keep `.env` private and do not commit it.
- Use `SUPABASE_SERVICE_ROLE_KEY` only on the server.
- If the database schema is not present, apply `schema.sql` in the Supabase SQL editor.
- Supabase Auth email/password must be valid for the project’s auth settings.

## Troubleshooting

- If the POC fails with a missing env variable, verify `.env` contains `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
- If auth login fails, verify `AUTH_TEST_EMAIL` and `AUTH_TEST_PASSWORD` are correct and that the email is allowed by Supabase.
- If relational queries fail, verify the `orders`, `users`, `products`, and `order_products` tables exist in the database.
