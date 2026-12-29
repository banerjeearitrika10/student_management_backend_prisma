---
paths:
  - "src/**/*.js"
---

# API layers

- **Validation**: `validate({ params, query, body })` puts parsed values on `req.validated`. Controllers read only from there, never `req.body` or `req.query` (`req.query` is read-only in Express 5). PUT uses `body` and PATCH uses `patchBody` (`partialBody(body)`); both call the same controller `update`.
- **Controllers** only translate HTTP and reply through `ApiResponse`. They have no try/catch because Express 5 forwards rejected promises to the error middleware.
- **Services** hold business rules and throw `ApiError`: 404 for a missing record, 400 for a foreign key in the body that does not exist, 409 for a department that still has students or courses.
- **Models** are the only layer that queries Prisma. Lists go through `paginate` (returns every row when neither `page` nor `size` is given; `page` is 0-based) and `buildSearch` (every word must match at least one field).
