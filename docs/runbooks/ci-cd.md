# CI/CD pipeline

Workflow: `.github/workflows/deploy.yml`.

```
checks-frontend ─┐
                 ├─> deploy
checks-backend  ─┘
```

| Job | What it checks |
|---|---|
| `checks-frontend` | lint, type check, production build, smoke tests, every page at 375/768/1440 px (accessibility, overflow, console errors) |
| `checks-backend` | committed secrets, critical dependency advisories, unit tests, schema, migrations, Row Level Security, API end-to-end |
| `deploy` | runs only on `main`, only when both checks pass |

Pull requests run the two checks and never deploy.

## One-time setup

1. **Deploying:** after the Railway project exists (`railway-deployment.md`), create a Railway project token, then in GitHub → Settings → Secrets and variables → Actions add the secret `RAILWAY_TOKEN` and the variable `RAILWAY_SERVICE` (the website service name). Turn off Railway's automatic GitHub deploys so only this workflow deploys. Until then the deploy job shows a warning and deploys nothing.
2. **Block bad merges:** GitHub → Settings → Branches → rule for `main`: require status checks `checks-frontend` and `checks-backend`.

Vercel still deploys on every push, whatever these checks say. Disconnect it once Railway is live.
