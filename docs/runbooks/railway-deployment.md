# Railway deployment (production)

The app and Postgres run together on Railway. The `Dockerfile` builds the app; on every start it
applies pending migrations (`scripts/migrate.mjs`) and then starts the server. A failed migration stops
the container, so Railway keeps serving the previous deploy.

Railway's dashboard labels may differ slightly from the names below.

## One-time setup

1. Create a Railway account and choose a paid plan (the free plan sleeps the app and has no custom domain).
2. **New Project → Deploy from GitHub repo →** this repository, branch `main`. Pick a region near Bangalore.
3. In the project, **+ New → Database → PostgreSQL**.
4. On the **website service** (not the database) set these variables:

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (a reference to the Postgres service) |
   | `SESSION_SECRET` | private random value, 32+ characters (`openssl rand -base64 48`). Required: without it nobody can sign in |
   | `CHECKOUT_MODE` | `assisted_lead` |
   | `NEXT_PUBLIC_CHECKOUT_MODE` | `assisted_lead` |
   | `NEXT_PUBLIC_APP_URL` | the public `https://` address (set after step 5) |

   `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.
5. Website service **Settings → Networking → Generate Domain**, then set `NEXT_PUBLIC_APP_URL` and redeploy.
6. Check `https://<domain>/api/health` shows `"database":"operational"`. "healthy" alone is not enough.
   If the logs show `SSL_NOT_SUPPORTED`, set `DATABASE_SSL=disable` (only valid on Railway's private network).

## First admin account

From a local terminal, using the Postgres service's **public** connection URL (do not commit or paste it anywhere):

```bash
read -rsp "Public database URL: " DATABASE_URL; export DATABASE_URL
DATABASE_SSL=require npm run db:seed-admin -- you@example.com 'a-long-unique-password'
unset DATABASE_URL
```

## Before real customers

- **Backups:** Postgres service → Backups: enable daily and weekly. Deleting the volume deletes its backups, so also keep an offsite `pg_dump`.
- **Email:** verify a sending domain with Resend, then set `RESEND_API_KEY` and `MAIL_FROM`. Without them password reset sends nothing.
- **Domain:** add `www.hummingdrops.com` under Networking, create the DNS record Railway shows, update `NEXT_PUBLIC_APP_URL`, redeploy.
- **Content:** replace placeholder legal text and confirm client claims (see `docs/qa/QA-2026-11-26.md`).
- Run a smoke test: register, subscribe, confirm in `/admin`, check `/api/health`.

## Notes

- Rate limiting is in memory, so keep one replica. The visitor address comes from `X-Real-IP`.
- Every migration runs on deploy. Take a backup before a release that changes the schema.
