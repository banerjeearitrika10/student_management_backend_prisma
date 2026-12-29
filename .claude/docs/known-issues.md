# Known issues, constraints and edge cases

Found by reading the code. Remove an entry when it is fixed.

## Gaps

- **No authentication or rate limiting.** Anyone who can reach the server can read, change and delete data, and `CORS_ORIGIN` defaults to `*`.
- **Unpaged lists are unbounded.** Without `page` or `size`, a list returns every row.
- **Missing indexes.** `student.department_id`, `courses.department_id` and `student_courses.course_id` have no index of their own, and search uses `ILIKE '%word%'`, so both slow down as tables grow.
- **Existence checks are not atomic.** If a referenced record is deleted between the check and the write, the client gets a generic 409 instead of the specific 400.

## Behaviour that may surprise

- PUT does not clear omitted optional fields; send `null`.
- `enrollment_date` cannot be cleared with `null`. `hod_name` is nullable in the database but required by the API, so older rows may still hold `null`.
- Unknown body fields are silently dropped. A PATCH containing only unknown fields gets "At least one field is required".
- `course_fee` accepts more than 2 decimals, and PostgreSQL rounds it. It is sent as a number but returned as a string.
- Department and course names are unique case-sensitively, so "Maths" and "maths" can both exist. Emails are lowercased first.

## To verify

- `created_at` and `updated_at` have no time zone, and `updated_at` is set by the database's own clock. If the database time zone is not UTC, the two may be offset from each other.
