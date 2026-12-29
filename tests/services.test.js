require('./setup');
const { test, afterEach, mock } = require('node:test');
const assert = require('node:assert/strict');
const studentModel = require('../src/models/student.model');
const courseModel = require('../src/models/course.model');
const departmentModel = require('../src/models/department.model');
const enrollmentModel = require('../src/models/enrollment.model');
const studentService = require('../src/services/student.service');
const courseService = require('../src/services/course.service');
const departmentService = require('../src/services/department.service');
const enrollmentService = require('../src/services/enrollment.service');

const stub = (model, method, value) => mock.method(model, method, async () => value);

afterEach(() => mock.restoreAll());

test('getById throws 404 for a missing record', async () => {
  for (const [service, model] of [
    [studentService, studentModel],
    [courseService, courseModel],
    [departmentService, departmentModel],
    [enrollmentService, enrollmentModel],
  ]) {
    stub(model, 'findById', null);
    await assert.rejects(service.getById(1), { name: 'ApiError', statusCode: 404 });
  }
});

test('create rejects a department that does not exist', async () => {
  stub(departmentModel, 'findById', null);
  for (const [service, model] of [[studentService, studentModel], [courseService, courseModel]]) {
    const create = stub(model, 'create', {});
    await assert.rejects(service.create({ department_id: 9 }), { statusCode: 400 });
    assert.equal(create.mock.callCount(), 0);
  }
});

test('create skips the department check when none is given', async () => {
  const find = stub(departmentModel, 'findById', null);
  stub(studentModel, 'create', { stu_id: 1 });
  assert.deepEqual(await studentService.create({ department_id: null }), { stu_id: 1 });
  assert.equal(find.mock.callCount(), 0);
});

test('a department with students or courses cannot be deleted', async () => {
  const remove = stub(departmentModel, 'remove', {});
  stub(departmentModel, 'findById', { _count: { students: 1, courses: 0 } });
  await assert.rejects(departmentService.remove(1), { statusCode: 409 });
  assert.equal(remove.mock.callCount(), 0);

  stub(departmentModel, 'findById', { _count: { students: 0, courses: 0 } });
  await departmentService.remove(1);
  assert.equal(remove.mock.callCount(), 1);
});

test('enrollment requires an existing student and course', async () => {
  stub(studentModel, 'findById', { stu_id: 1 });
  stub(courseModel, 'findById', null);
  await assert.rejects(enrollmentService.create({ stu_id: 1, course_id: 9 }), {
    statusCode: 400,
    message: /course_id/,
  });
});
