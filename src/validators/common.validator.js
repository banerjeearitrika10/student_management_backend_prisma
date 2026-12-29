const { z } = require('zod');

const MAX_INT = 2147483647; // PostgreSQL integer

const id = z.number().int().positive().max(MAX_INT);
const queryId = z.coerce.number().int().positive().max(MAX_INT);

const requiredText = (max) => z.string().trim().min(1, 'Required').max(max);

const idParams = z.object({ id: queryId });

const listQuery = z.object({
  page: z.coerce.number().int().min(0).max(1_000_000).optional(),
  size: z.coerce.number().int().min(1).max(100).optional(),
  search: z.string().trim().max(200).optional(),
});

// Body for PATCH: every field optional, but at least one must be present.
const partialBody = (schema) =>
  schema.partial().refine((body) => Object.keys(body).length > 0, {
    message: 'At least one field is required',
  });

const dateOnly = z.iso.date('Expected a valid date in YYYY-MM-DD format');
const toDate = (value) => (value ? new Date(value) : value);

module.exports = {
  MAX_INT, id, queryId, requiredText, idParams, listQuery, partialBody, dateOnly, toDate,
};
