# Supabase Theory and Offerings

This guide explains the core Supabase platform, what it offers, how to navigate the dashboard, and example use cases for each major capability.

## What is Supabase?

Supabase is an open-source backend-as-a-service built on PostgreSQL. It provides a full-stack developer platform with database, authentication, storage, realtime, and edge function capabilities, while exposing a developer-friendly API.

Supabase is often described as "Firebase for Postgres" because it combines a managed database with client libraries, authentication, realtime subscriptions, and serverless features.

## Core Supabase Offerings

### 1. Database

Supabase includes a hosted PostgreSQL database with:

- SQL schema management
- row-level security (RLS) policies
- auto-generated REST and realtime APIs
- extensions such as `pg_graphql`, `pgvector`, and `uuid-ossp`

#### Database Example

- Create tables using SQL or the dashboard SQL editor
- Use Supabase client libraries to query rows:

```js
const { data, error } = await supabase
  .from('users')
  .select('*')
  .limit(10);
```

- Use relational joins via Supabase `select` syntax:

```js
const { data, error } = await supabase
  .from('orders')
  .select('id, users(name), order_products(product:products(name, price))');
```

### 2. Authentication

Supabase Auth handles sign-up, login, password reset, third-party OAuth, and session management.

Key features:

- Email/password authentication
- OAuth providers (Google, GitHub, Apple, etc.)
- Magic links
- User metadata and roles
- JWT access tokens

#### Auth Example

```js
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'secret'
});

const token = data.session.access_token;
```

Authenticated requests can then be made by passing the session token or by using the built-in client auth state.

### 3. Storage

Supabase Storage is an object storage layer for files, media, and other assets.

Features:

- Buckets for organized storage
- Public or private access rules
- Presigned URLs for secure downloads
- Built-in file upload and download APIs

#### Storage Example

```js
const { data, error } = await supabase.storage
  .from('avatars')
  .upload('public/user123/avatar.png', file);
```

### 4. Realtime

Supabase Realtime is built on PostgreSQL `logical replication` and enables live subscriptions to database changes.

Use cases:

- live dashboards
- chat applications
- collaborative editing
- notifications

#### Realtime Example

```js
const mySubscription = supabase
  .channel('public:orders')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
    console.log('Change received:', payload);
  })
  .subscribe();
```

### 5. Edge Functions

Supabase Edge Functions let you deploy serverless JavaScript/TypeScript functions close to users.

They are useful for:

- custom APIs
- webhooks
- secure server-side operations
- integration with external services

#### Edge Function Example

```js
export default async function handler(request) {
  return new Response(JSON.stringify({ ok: true }));
}
```

## Platform Navigation

### Dashboard Sections

- **Project Settings** — manage API keys, database connection info, and environment variables.
- **Table Editor** — create, modify, or browse tables and rows.
- **SQL Editor** — run raw SQL scripts and apply schema changes.
- **Auth** — manage users, providers, email templates, and policies.
- **Storage** — manage buckets, files, and access controls.
- **Realtime** — configure realtime logs and listen for database events.
- **Extensions** — enable PostgreSQL extensions.
- **Logs** — inspect API and database activity.

### Policies and RLS

Row-Level Security is a powerful access control mechanism in Supabase.

- RLS is enabled per table.
- Policies determine which users or roles can read, insert, update, or delete rows.
- Authenticated requests can be scoped with JWT claims.

Example policy rule:

```sql
CREATE POLICY "Allow users to read own profile"
ON public.users
FOR SELECT USING (auth.uid() = id);
```

## Practical Development Pattern

1. Use `.env` for local configuration.
2. Use `src/config.js` to load env variables.
3. Create a shared Supabase client in `src/supabaseClient.js`.
4. Keep business logic in reusable modules under `src/`.
5. Run examples from `examples/` to verify capabilities.

## Supabase Strengths

- Rapid backend setup with managed Postgres
- First-class auth and storage integration
- Realtime updates without custom websockets
- Open-source SDKs and extensible SQL layer
- Good developer experience with dashboard + CLI

## When to use Supabase

Use Supabase when you need:

- a managed Postgres backend fast
- auth and database in one platform
- realtime subscriptions backed by SQL
- serverless functions alongside DB logic

## Summary

Supabase is a full backend platform that combines a managed Postgres database with auth, storage, realtime, and edge functions.

This project uses Supabase primarily for database reads/inserts and authentication examples, but the theory applies to every Supabase offering.
