---
name: new-api
description: Add or extend a REST API in this project following its conventions (zod validation, ApiResponse, ApiError, route/controller/service/model layers). Use whenever the user asks to create a new API, endpoint, route, resource, module or CRUD, or to add a field to an existing resource.
argument-hint: "[resource or endpoint, e.g. teachers with name, email, department_id]"
---

# New API

Request: $ARGUMENTS (if empty, take it from the conversation)

## 1. Settle the scope

Decide which case applies:

- **New resource**: a new table with CRUD endpoints. Do every step below.
- **New endpoint on an existing resource**: skip step 2 unless the schema changes, and add to the existing files.
- **New field**: update the schema, migration, validator, and search/include in the model if relevant.

Ask only if fields, required/optional status or relationships cannot be reasonably inferred. Otherwise choose sensible defaults and state them at the end.

Read the closest existing resource in every layer before writing, and match its style:

- `department`: no foreign key; blocks deletion while children exist
- `student` / `course`: optional foreign key, search across a relation
- `enrollment`: join table, required foreign keys

## 2. Change the schema (only if needed)

Follow [references/schema.md](references/schema.md). Ask the user before running any migration.

## 3. Write the code

Follow [references/layers.md](references/layers.md), in the order validator → model → service → controller → route. For anything other than standard CRUD, also see [references/custom-endpoint.md](references/custom-endpoint.md).

Always:

- Validate all input with zod; controllers read only `req.validated`
- Controllers reply with `ApiResponse`; services throw `ApiError`
- Only models use Prisma

## 4. Document and check

Follow [references/verify.md](references/verify.md).
