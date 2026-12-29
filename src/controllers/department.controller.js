const departmentService = require('../services/department.service');
const ApiResponse = require('../utils/ApiResponse');

// Express 5 forwards rejected promises to the error middleware, so no try/catch is needed.

exports.getAll = async (req, res) => {
  const { data, pagination } = await departmentService.getAll(req.validated.query);
  new ApiResponse(200, data, 'Departments fetched successfully', pagination).send(res);
};

exports.getById = async (req, res) => {
  const department = await departmentService.getById(req.validated.params.id);
  new ApiResponse(200, department, 'Department fetched successfully').send(res);
};

exports.create = async (req, res) => {
  const department = await departmentService.create(req.validated.body);
  new ApiResponse(201, department, 'Department created successfully').send(res);
};

exports.update = async (req, res) => {
  const { params, body } = req.validated;
  const department = await departmentService.update(params.id, body);
  new ApiResponse(200, department, 'Department updated successfully').send(res);
};

exports.remove = async (req, res) => {
  const department = await departmentService.remove(req.validated.params.id);
  new ApiResponse(200, department, 'Department deleted successfully').send(res);
};
