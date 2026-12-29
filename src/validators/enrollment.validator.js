const { z } = require('zod');
const common = require('./common.validator');

const body = z.object({
  stu_id: common.id,
  course_id: common.id,
  enrollment_date: common.dateOnly.optional().transform(common.toDate),
});

const listQuery = common.listQuery.extend({
  stu_id: common.queryId.optional(),
  course_id: common.queryId.optional(),
});

module.exports = { listQuery, body, patchBody: common.partialBody(body) };
