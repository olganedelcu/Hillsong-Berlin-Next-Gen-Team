## Application architecture
- Keep shared ministry chrome and the single auth-state subscription in the root-provided shell, with a language context for all interface text; this prevents competing subscriptions and keeps language consistent.
- This branch is a static SPA on GitHub Pages: load public lessons/events from the browser with the RLS-scoped publishable client and TanStack Query loaders; never ship a service-role key.
- Store team permissions in user_roles, not profiles or editable metadata, and enforce is_team in every write path and database policy; signing in alone never grants editing rights.
- Store lesson photos privately; storage RLS lets visitors read only files of published lessons (db/static-hosting.sql), while team uploads require role-based storage policies.
- Keep reusable ministry UI under src/components/ministry and public URLs top-level; signed-in editing lives under the managed authenticated layout.
