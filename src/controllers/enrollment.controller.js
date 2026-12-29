const enrollmentService = require('../services/enrollment.service');
const ApiResponse = require('../utils/ApiResponse');

// Express 5 forwards rejected promises to the error middleware, so no try/catch is needed.

exports.getAll = async (req, res) => {
  const { data, pagination } = await enrollmentService.getAll(req.validated.query);
  new ApiResponse(200, data, 'Enrollments fetched successfully', pagination).send(res);
};

exports.getById = async (req, res) => {
  const enrollment = await enrollmentService.getById(req.validated.params.id);
  new ApiResponse(200, enrollment, 'Enrollment fetched successfully').send(res);
};

exports.create = async (req, res) => {
  const enrollment = await enrollmentService.create(req.validated.body);
  new ApiResponse(201, enrollment, 'Enrollment created successfully').send(res);
};

exports.update = async (req, res) => {
  const { params, body } = req.validated;
  const enrollment = await enrollmentService.update(params.id, body);
  new ApiResponse(200, enrollment, 'Enrollment updated successfully').send(res);
};

exports.remove = async (req, res) => {
  const enrollment = await enrollmentService.remove(req.validated.params.id);
  new ApiResponse(200, enrollment, 'Enrollment deleted successfully').send(res);
};
