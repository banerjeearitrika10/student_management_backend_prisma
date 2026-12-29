# Project context

Backend API for managing departments, students, courses and enrollments. There is no frontend in this repository.

| Area | Choice |
| --- | --- |
| Runtime | Node.js `^20.19 \|\| ^22.12 \|\| >=24`, CommonJS, plain JavaScript |
| HTTP | Express 5, helmet, cors, morgan |
| Database | PostgreSQL through Prisma 7 with the `@prisma/adapter-pg` driver adapter |
| Validation | zod 4, for requests and environment variables |
| Tests | Built-in `node:test` |

## Environment

Variables are listed in `.env.example` and validated in `src/config/env.js`; the app refuses to start if one is invalid or the database is unreachable.

- `CORS_ORIGIN`: `*` or a comma-separated list of origins
- `NODE_ENV=production` switches request logs to the `combined` format

## GitHub Actions

| Workflow | Runs when | Does |
| --- | --- | --- |
| `claude-code-review.yml` | A pull request is opened, updated, reopened or marked ready | Claude reviews it and comments on the pull request |
| `claude.yml` | `@claude` is mentioned in an issue, comment or review | Claude carries out the request |

Both need the `CLAUDE_CODE_OAUTH_TOKEN` repository secret. No workflow runs the unit tests, so run `npm test` before committing.

## Deployment

No Docker or deployment configuration exists yet. Document it here when it is added.
