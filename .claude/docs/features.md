# Features

Current state. Request and query details are in `README.md`.

All four resources support list, get one, create, replace (PUT), partial update (PATCH) and delete.

| Resource | Search fields | Filters | Get-one also returns |
| --- | --- | --- | --- |
| departments | department name, HOD name | none | number of students and courses |
| students | first name, last name, email, department name | `department_id` | department, enrollments with their courses |
| courses | course name, department name | `department_id` | department, number of enrollments |
| enrollments | student first name, last name and email, course name | `stu_id`, `course_id` | student and course |

Not implemented: authentication, roles, rate limiting, sorting options, soft delete, bulk operations.
