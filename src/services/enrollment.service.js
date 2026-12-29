const enrollmentModel = require('../models/enrollment.model');
const studentModel = require('../models/student.model');
const courseModel = require('../models/course.model');
const ApiError = require('../utils/ApiError');

const assertReferencesExist = async ({ stu_id, course_id }) => {
  if (stu_id !== undefined && !(await studentModel.findById(stu_id))) {
    throw new ApiError(400, 'Invalid stu_id: student does not exist');
  }
  if (course_id !== undefined && !(await courseModel.findById(course_id))) {
    throw new ApiError(400, 'Invalid course_id: course does not exist');
  }
};

exports.getAll = (query) => enrollmentModel.findAll(query);

exports.getById = async (id) => {
  const enrollment = await enrollmentModel.findById(id);
  if (!enrollment) throw new ApiError(404, 'Enrollment not found');
  return enrollment;
};

exports.create = async (data) => {
  await assertReferencesExist(data);
  return enrollmentModel.create(data);
};

exports.update = async (id, data) => {
  await exports.getById(id);
  await assertReferencesExist(data);
  return enrollmentModel.update(id, data);
};

exports.remove = async (id) => {
  await exports.getById(id);
  return enrollmentModel.remove(id);
};
