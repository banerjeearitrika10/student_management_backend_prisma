const { z } = require('zod');
const { requiredText, listQuery, partialBody } = require('./common.validator');

const body = z.object({
  department_name: requiredText(100),
  hod_name: requiredText(100),
});

module.exports = { listQuery, body, patchBody: partialBody(body) };
