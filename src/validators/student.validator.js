const { z } = require('zod');
const common = require('./common.validator');

const body = z.object({
  first_name: common.requiredText(100),
  last_name: common.requiredText(100),
  email: z.string().trim().toLowerCase().max(150).pipe(z.email()),
  date_of_birth: common.dateOnly
    .refine((value) => new Date(value) <= new Date(), 'Date of birth cannot be in the future')
    .nullish()
    .transform(common.toDate),
  department_id: common.id.nullish(),
});

const listQuery = common.listQuery.extend({
  department_id: common.queryId.optional(),
});

module.exports = { listQuery, body, patchBody: common.partialBody(body) };
