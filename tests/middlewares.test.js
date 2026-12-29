require('./setup');
const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const { z } = require('zod');
const { Prisma } = require('@prisma/client');
const ApiError = require('../src/utils/ApiError');
const validate = require('../src/middlewares/validate.middleware');
const errorHandler = require('../src/middlewares/error.middleware');

const respond = (error) => {
  const res = {
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  return errorHandler(error, { method: 'GET', path: '/' }, res, () => {});
};

const prismaError = (code, meta) =>
  new Prisma.PrismaClientKnownRequestError('failed', { code, clientVersion: 'test', meta });

test('validate stores parsed values on req.validated', () => {
  const req = { params: { id: '5' } };
  const next = mock.fn();
  validate({ params: z.object({ id: z.coerce.number() }) })(req, {}, next);
  assert.deepEqual(req.validated, { params: { id: 5 } });
  assert.equal(next.mock.callCount(), 1);
});

test('validate throws a 400 listing the invalid fields', () => {
  const run = () => validate({ body: z.object({ name: z.string() }) })({ body: {} }, {}, () => {});
  assert.throws(run, (error) => {
    assert.equal(error.statusCode, 400);
    assert.equal(error.errors[0].field, 'name');
    return true;
  });
});

test('error handler maps ApiError and Prisma errors', () => {
  assert.equal(respond(new ApiError(404, 'Gone')).body.message, 'Gone');
  assert.equal(respond(prismaError('P2025')).code, 404);
  assert.equal(respond(prismaError('P2003')).code, 409);

  const duplicate = respond(
    prismaError('P2002', {
      driverAdapterError: { cause: { constraint: { index: 'student_email_key' } } },
    })
  );
  assert.equal(duplicate.code, 409);
  assert.equal(duplicate.body.message, 'A student with this email already exists');
});

test('error handler hides unexpected error details', () => {
  const log = mock.method(console, 'error', () => {});
  const res = respond(new Error('secret detail'));
  log.mock.restore();
  assert.equal(res.code, 500);
  assert.equal(res.body.message, 'Internal server error');
});
