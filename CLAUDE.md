# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

REST backend for departments, students, courses and enrollments: Express 5, PostgreSQL, Prisma 7, zod 4. Plain JavaScript, CommonJS.

## Commands

```bash
npm install          # also runs prisma generate (postinstall)
npm run dev          # nodemon; exits at startup if the database is unreachable
npm start
npm test             # all unit tests (node:test); no database needed
node --test tests/services.test.js                 # one file
node --test --test-name-pattern="department"       # tests matching a name
npm run db:generate  # regenerate the client after editing schema.prisma
npm run db:migrate   # create and apply a migration
npm run db:deploy    # apply existing migrations (new, empty database)
```

There is no linter or build step configured.

Unit tests live in `tests/*.test.js` and require `./setup` first, which sets fake `DB_*` values so they cannot reach the real database. Stub model functions with `mock.method`. Add or update tests with every behaviour change in `src/`.

## Architecture

`routes` → `validate` middleware → `controllers` → `services` → `models` → Prisma

Each resource has one file per layer, and the four resources follow the same pattern. Use the `new-api` skill (`.claude/skills/new-api/`) when adding a resource, endpoint or field.

## Docs

Read `core.md` before changing code, and the others when they are relevant. Keep them current when behaviour changes.

| File | Contents |
| --- | --- |
| [core.md](.claude/docs/core.md) | Non-negotiable rules, status codes, response shapes |
| [project-context.md](.claude/docs/project-context.md) | Stack, environment, deployment status |
| [architecture.md](.claude/docs/architecture.md) | Data model, request flow, shared pieces |
| [features.md](.claude/docs/features.md) | All active features (current state) |
| [known-issues.md](.claude/docs/known-issues.md) | Gaps, constraints, edge cases |
| [git-workflow.md](.claude/docs/git-workflow.md) | Steps to follow after completing a development task: review, test, commit |
| [README.md](README.md) | API contract: endpoints, query parameters, request bodies |

These load automatically when working on matching files:

| File | Contents |
| --- | --- |
| [api-layers.md](.claude/rules/api-layers.md) | What each layer may do (`src/`) |
| [database.md](.claude/rules/database.md) | Prisma, migrations, triggers, serialization |
