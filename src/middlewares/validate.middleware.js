const ApiError = require('../utils/ApiError');

/**
 * Validates request parts against zod schemas, e.g. validate({ params, body }).
 * Parsed values are placed on req.validated (req.query is read-only in Express 5).
 */
const validate = (schemas) => (req, res, next) => {
  const errors = [];
  req.validated = {};

  for (const [part, schema] of Object.entries(schemas)) {
    const result = schema.safeParse(req[part] ?? {});

    if (result.success) {
      req.validated[part] = result.data;
    } else {
      errors.push(
        ...result.error.issues.map((issue) => ({
          field: issue.path.join('.') || part,
          message: issue.message,
        }))
      );
    }
  }

  if (errors.length > 0) {
    throw new ApiError(400, 'Validation failed', errors);
  }
  next();
};

module.exports = validate;
