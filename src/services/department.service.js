const departmentModel = require('../models/department.model');
const ApiError = require('../utils/ApiError');

exports.getAll = (query) => departmentModel.findAll(query);

exports.getById = async (id) => {
  const department = await departmentModel.findById(id);
  if (!department) throw new ApiError(404, 'Department not found');
  return department;
};

exports.create = (data) => departmentModel.create(data);

exports.update = async (id, data) => {
  await exports.getById(id);
  return departmentModel.update(id, data);
};

exports.remove = async (id) => {
  const { _count: count } = await exports.getById(id);

  if (count.students > 0 || count.courses > 0) {
    throw new ApiError(
      409,
      `Department still has ${count.students} student(s) and ${count.courses} course(s); reassign or delete them first`
    );
  }
  return departmentModel.remove(id);
};
