const { z } = require('zod');
const common = require('./common.validator');

const body = z.object({
  course_name: common.requiredText(100),
  department_id: common.id.nullish(),
  duration_months: z.number().int().positive().max(common.MAX_INT),
  course_fee: z.number().min(0).max(99999999.99).nullish(),
});

const listQuery = common.listQuery.extend({
  department_id: common.queryId.optional(),
});

module.exports = { listQuery, body, patchBody: common.partialBody(body) };
