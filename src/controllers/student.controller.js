const studentService = require('../services/student.service');
const ApiResponse = require('../utils/ApiResponse');

// Express 5 forwards rejected promises to the error middleware, so no try/catch is needed.

exports.getAll = async (req, res) => {
  const { data, pagination } = await studentService.getAll(req.validated.query);
  new ApiResponse(200, data, 'Students fetched successfully', pagination).send(res);
};

exports.getById = async (req, res) => {
  const student = await studentService.getById(req.validated.params.id);
  new ApiResponse(200, student, 'Student fetched successfully').send(res);
};

exports.create = async (req, res) => {
  const student = await studentService.create(req.validated.body);
  new ApiResponse(201, student, 'Student created successfully').send(res);
};

exports.update = async (req, res) => {
  const { params, body } = req.validated;
  const student = await studentService.update(params.id, body);
  new ApiResponse(200, student, 'Student updated successfully').send(res);
};

exports.remove = async (req, res) => {
  const student = await studentService.remove(req.validated.params.id);
  new ApiResponse(200, student, 'Student deleted successfully').send(res);
};
