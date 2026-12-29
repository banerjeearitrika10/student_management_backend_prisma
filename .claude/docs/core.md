# Core rules

Non-negotiable. Details are in `.claude/rules/`.

1. Keep the layers separate: `routes` → `validate` → `controllers` → `services` → `models`. Only models use Prisma.
2. Validate every input with zod. Controllers read only `req.validated`.
3. Controllers reply through `ApiResponse`, with no `try/catch`. Services throw `ApiError`.
4. Never edit an applied migration. Create a new one, and ask before running it.
5. A new table with `updated_at` needs its database trigger; a new unique constraint needs a message in `error.middleware.js`; a new DATE or money column needs an entry in `src/config/prisma.js`.
6. Every behaviour change in `src/` comes with a unit test. Tests never touch the real database.
7. When the API contract changes, update `README.md` and [features.md](features.md).

## Fixed values

The schema has no enums. The status codes in use are:

| Code | Meaning |
| --- | --- |
| 200 / 201 | Success / created. Delete returns 200 with the deleted record |
| 400 | Validation failed, or a referenced `department_id`, `stu_id` or `course_id` does not exist |
| 404 | Record or route not found |
| 409 | Duplicate value, or a conflict with related records |
| 500 | Unexpected error; details are logged, never returned |

Response shapes:

- Success: `{ statusCode, success, message, data, pagination? }`
- Error: `{ statusCode, success: false, message, errors }`, where `errors` is a list of `{ field, message }`
