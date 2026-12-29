const studentModel = require('../models/student.model');
const departmentModel = require('../models/department.model');
const ApiError = require('../utils/ApiError');

const assertDepartmentExists = async (departmentId) => {
  if (departmentId == null) return;
  if (!(await departmentModel.findById(departmentId))) {
    throw new ApiError(400, 'Invalid department_id: department does not exist');
  }
};

exports.getAll = (query) => studentModel.findAll(query);

exports.getById = async (id) => {
  const student = await studentModel.findById(id);
  if (!student) throw new ApiError(404, 'Student not found');
  return student;
};

exports.create = async (data) => {
  await assertDepartmentExists(data.department_id);
  return studentModel.create(data);
};

exports.update = async (id, data) => {
  await exports.getById(id);
  await assertDepartmentExists(data.department_id);
  return studentModel.update(id, data);
};

// Enrollments of the student are removed by the database (ON DELETE CASCADE).
exports.remove = async (id) => {
  await exports.getById(id);
  return studentModel.remove(id);
};
