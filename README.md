# Student Management System – Backend

Node.js, Express 5, PostgreSQL and Prisma 7.

## Relationships

- Department 1 → many Students (`student.department_id`)
- Department 1 → many Courses (`courses.department_id`)
- Students many ↔ many Courses (`student_courses`, exposed as enrollments)

## Structure

```
prisma/            schema and migrations
src/
  config/          environment, database URL, Prisma client
  routes/          URL -> validation -> controller
  validators/      zod request schemas
  middlewares/     validation, 404, error handling
  controllers/     HTTP request/response only
  services/        business rules
  models/          database queries (Prisma)
  utils/           ApiError, ApiResponse, pagination, search
```

## Setup

```bash
cp .env.example .env    # then fill in the DB_* values
npm install             # also generates the Prisma client
npm run dev
```

Database that already has the tables: nothing else is needed to run the app. Before
adding your first migration, run `npm run db:baseline` once so Prisma treats the
existing tables as migration `0_init`.

New, empty database: run `npm run db:deploy` to create the tables.

## API

Base URL: `http://localhost:3000/api`. Resources: `/departments`, `/students`,
`/courses`, `/enrollments`.

| Method | Path             | Action                                      |
| ------ | ---------------- | ------------------------------------------- |
| GET    | `/students`      | List (pagination and search)                |
| GET    | `/students/:id`  | Get one                                     |
| POST   | `/students`      | Create                                      |
| PUT    | `/students/:id`  | Update; all required fields must be sent    |
| PATCH  | `/students/:id`  | Update only the fields sent                 |
| DELETE | `/students/:id`  | Delete                                      |

The other resources have the same endpoints. PUT leaves omitted optional fields unchanged;
send `null` to clear one.

### List query parameters

| Parameter       | Notes                                                              |
| --------------- | ------------------------------------------------------------------ |
| `page`          | Starts at **0**. Defaults to 0 when only `size` is sent            |
| `size`          | 1–100. Defaults to 10 when only `page` is sent                     |
| `search`        | Case-insensitive; every word must match one of the text fields     |
| `department_id` | Filter for students and courses                                    |
| `stu_id`, `course_id` | Filters for enrollments                                      |

Without `page` and `size`, all matching records are returned.

```
GET /api/students
GET /api/students?page=0&size=10
GET /api/students?search=john&page=0&size=10
```

### Request bodies

| Resource    | Required                             | Optional                         |
| ----------- | ------------------------------------ | -------------------------------- |
| departments | `department_name`, `hod_name`        |                                  |
| students    | `first_name`, `last_name`, `email`   | `date_of_birth`, `department_id` |
| courses     | `course_name`, `duration_months`     | `department_id`, `course_fee`    |
| enrollments | `stu_id`, `course_id`                | `enrollment_date`                |

Dates use `YYYY-MM-DD`.

### Deleting

A department that still has students or courses cannot be deleted (409). Deleting a
student or course also deletes its enrollments.
