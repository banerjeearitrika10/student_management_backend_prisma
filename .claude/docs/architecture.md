# Architecture

## Data model

```
departments 1 ──< student          (department_id, optional)
departments 1 ──< courses          (department_id, optional)
student     1 ──< student_courses >── 1 courses
```

| API resource | Prisma model | Table | Key |
| --- | --- | --- | --- |
| `/departments` | `Department` | `departments` | `department_id` |
| `/students` | `Student` | `student` | `stu_id` |
| `/courses` | `Course` | `courses` | `course_id` |
| `/enrollments` | `StudentCourse` | `student_courses` | `student_course_id` |

Unique: `department_name`, `course_name`, student `email`, and the pair (`stu_id`, `course_id`).

Deleting a student or course cascades to its enrollments in the database. Deleting a department that is still in use is refused by the service, with foreign keys as the backstop.

## Request flow

1. `src/index.js` checks the database connection, then starts `src/app.js`.
2. The route runs `validate(...)`, which puts parsed input on `req.validated` or throws a 400.
3. Controller → service (rules, existence checks) → model (Prisma query).
4. The controller sends an `ApiResponse`. Anything thrown goes to `error.middleware.js`, which turns `ApiError`, Prisma and Express errors into one response shape.

## Shared pieces

- `utils/pagination.js`: list queries with optional paging
- `utils/search.js`: multi-word, case-insensitive search
- `validators/common.validator.js`: reusable zod fields and `partialBody` for PATCH
- `config/prisma.js`: the client, extended to format dates and money
