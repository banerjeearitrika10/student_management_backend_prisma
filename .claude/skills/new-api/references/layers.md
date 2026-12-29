# Layer conventions

## Validator (`src/validators/<name>.validator.js`)

- Needed whenever the endpoint takes params, query or body. Skip it only when there is no input.
- Reuse `common.validator.js`: `id` (body), `queryId` (query), `idParams`, `requiredText(max)`, `listQuery`, `partialBody`, `dateOnly` with `toDate`.
- Limits must match the column: `VarChar(100)` → `requiredText(100)`, `Decimal(10,2)` → `max(99999999.99)`.
- Optional and nullable → `.nullish()`. Optional but not clearable → `.optional()`.
- Resources export `{ listQuery, body, patchBody: partialBody(body) }`.

## Model (`src/models/<name>.model.js`)

- The only layer that uses `prisma`. Lists use `paginate` with a stable `orderBy`, and `buildSearch` over the text fields.
- Use `select` for related records so only the needed fields are returned.

## Service (`src/services/<name>.service.js`)

- Business rules live here, and this is where `ApiError` is thrown: 404 record not found, 400 foreign key in the body does not exist, 409 conflict with existing data.
- `update` and `remove` call `getById` first so a missing record gives a specific 404.
- Do not pre-check uniqueness; the error middleware turns the database error into a 409.

## Controller (`src/controllers/<name>.controller.js`)

- Read input only from `req.validated`, call one service function, reply with `new ApiResponse(status, data, message, pagination).send(res)`.
- 201 for create, 200 otherwise, including delete. Messages look like `Student created successfully`.
- No `try/catch`, no `res.json`, no Prisma, and no `ApiError`: errors belong in the service and reach the error middleware automatically.

## Route (`src/routes/<name>.route.js`)

- `validate({ params, query, body })` goes before the controller. PUT uses `body`, PATCH uses `patchBody`, both call `controller.update`.
- Put literal paths such as `/summary` above `/:id`, or `/:id` will capture them.
- Register a new resource in `src/routes/index.js` with a plural path.
