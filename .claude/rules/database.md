---
paths:
  - "prisma/**"
  - "prisma.config.js"
  - ".env.example"
  - "src/config/**/*.js"
  - "src/models/**/*.js"
  - "src/validators/**/*.js"
  - "src/middlewares/error.middleware.js"
---

# Database and Prisma

- **Configuration**: copy `.env.example` to `.env`. There is no `DATABASE_URL`: `src/config/env.js` validates the `DB_*` variables and `src/config/database.js` builds the URL. The runtime client and the Prisma CLI (through `prisma.config.js`) both use it, so `schema.prisma` has no `url`, and Prisma commands fail if the env vars are invalid.
- **Existing databases**: if the tables already existed before Prisma, run `npm run db:baseline` once before the first new migration, to mark `0_init` as applied.
- **Serialized fields**: the client in `src/config/prisma.js` is extended so that `date_of_birth` and `enrollment_date` come back as `YYYY-MM-DD` strings and `course_fee` as a 2-decimal string, not `Date`/`Decimal`. A new DATE or money column needs an entry there. On input, validators convert date strings to `Date` with `common.toDate`.
- **`updated_at` is maintained by database triggers**, not Prisma's `@updatedAt`. They are hand-written SQL at the end of `prisma/migrations/0_init/migration.sql`. Prisma does not generate them, so a new table with `updated_at` needs its trigger added to the migration by hand.
- **Unique constraint messages**: `src/middlewares/error.middleware.js` maps PostgreSQL index names to 409 messages. Add an entry for each new unique constraint, otherwise clients get the generic "Record already exists".
- **Naming**: the enrollments resource is the `StudentCourse` model (`prisma.studentCourse`, table `student_courses`, key `student_course_id`). Students live in table `student` with key `stu_id`. Fields are snake_case from the database through to the JSON API.
- **Cascades** happen in the database: deleting a student or course deletes its enrollments.
