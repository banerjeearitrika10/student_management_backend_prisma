require('./setup');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const student = require('../src/validators/student.validator');
const course = require('../src/validators/course.validator');
const department = require('../src/validators/department.validator');
const enrollment = require('../src/validators/enrollment.validator');

test('student body is normalized', () => {
  const result = student.body.parse({
    first_name: ' Ana ',
    last_name: 'Roy',
    email: ' ANA@Example.com ',
    date_of_birth: '2000-01-31',
  });
  assert.equal(result.first_name, 'Ana');
  assert.equal(result.email, 'ana@example.com');
  assert.deepEqual(result.date_of_birth, new Date('2000-01-31'));
});

test('student body rejects a bad email and a future birth date', () => {
  const valid = { first_name: 'Ana', last_name: 'Roy', email: 'ana@example.com' };
  assert.equal(student.body.safeParse({ ...valid, email: 'nope' }).success, false);
  assert.equal(student.body.safeParse({ ...valid, date_of_birth: '9999-01-01' }).success, false);
});

test('PATCH bodies accept one field but not an empty object', () => {
  assert.equal(department.patchBody.safeParse({ hod_name: 'Dr Sen' }).success, true);
  for (const validator of [student, course, department, enrollment]) {
    assert.equal(validator.patchBody.safeParse({}).success, false);
  }
});

test('course fee can be cleared but not negative', () => {
  const valid = { course_name: 'Maths', duration_months: 6 };
  assert.equal(course.body.safeParse({ ...valid, course_fee: null }).success, true);
  assert.equal(course.body.safeParse({ ...valid, course_fee: -1 }).success, false);
});

test('list query converts numbers and limits the page size', () => {
  assert.deepEqual(enrollment.listQuery.parse({ page: '0', size: '100', stu_id: '3' }), {
    page: 0,
    size: 100,
    stu_id: 3,
  });
  assert.equal(enrollment.listQuery.safeParse({ size: '101' }).success, false);
});
