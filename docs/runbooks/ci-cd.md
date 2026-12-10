# CI/CD pipeline

Workflow: `.github/workflows/ci.yml`, on every pull request to `main` and every push to `main`.

| Job | Blocks on |
|---|---|
| Lint | any ESLint error |
| Type check | any TypeScript error |
| Security | committed secrets or env files; critical dependency advisories (high ones are only reported) |
| Backend: unit tests | failing test, migration that does not apply, schema drift, table without Row Level Security |
| Backend: API end-to-end | any failed check against the real Docker image with Postgres |
| Frontend: build | failed production build or smoke test |
| Frontend: page sweep | accessibility violation, horizontal overflow or console error on any page at 375/768/1440 px |
| **CI passed** | any job above not succeeding |

## Blocking merges and deploys

The workflow reports results; these two settings enforce them. Both are one-time, in a web dashboard.

1. **GitHub** → Settings → Branches → add a rule for `main`: require a pull request, and require the status check **CI passed**.
2. **Railway** → website service → Settings → enable **Wait for CI**. Railway then deploys a commit only after its GitHub checks succeed.

Vercel deploys on every push regardless of these checks. Disconnect it once Railway is live.

## When a job fails

Open the run in the Actions tab. The end-to-end jobs print app logs, and the page sweep uploads screenshots as the `page-sweep` artifact.
