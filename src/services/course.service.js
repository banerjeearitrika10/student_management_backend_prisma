const courseModel = require('../models/course.model');
const departmentModel = require('../models/department.model');
const ApiError = require('../utils/ApiError');

const assertDepartmentExists = async (departmentId) => {
  if (departmentId == null) return;
  if (!(await departmentModel.findById(departmentId))) {
    throw new ApiError(400, 'Invalid department_id: department does not exist');
  }
};

exports.getAll = (query) => courseModel.findAll(query);

exports.getById = async (id) => {
  const course = await courseModel.findById(id);
  if (!course) throw new ApiError(404, 'Course not found');
  return course;
};

exports.create = async (data) => {
  await assertDepartmentExists(data.department_id);
  return courseModel.create(data);
};

exports.update = async (id, data) => {
  await exports.getById(id);
  await assertDepartmentExists(data.department_id);
  return courseModel.update(id, data);
};

// Enrollments of the course are removed by the database (ON DELETE CASCADE).
exports.remove = async (id) => {
  await exports.getById(id);
  return courseModel.remove(id);
};
