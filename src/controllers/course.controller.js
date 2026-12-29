const courseService = require('../services/course.service');
const ApiResponse = require('../utils/ApiResponse');

// Express 5 forwards rejected promises to the error middleware, so no try/catch is needed.

exports.getAll = async (req, res) => {
  const { data, pagination } = await courseService.getAll(req.validated.query);
  new ApiResponse(200, data, 'Courses fetched successfully', pagination).send(res);
};

exports.getById = async (req, res) => {
  const course = await courseService.getById(req.validated.params.id);
  new ApiResponse(200, course, 'Course fetched successfully').send(res);
};

exports.create = async (req, res) => {
  const course = await courseService.create(req.validated.body);
  new ApiResponse(201, course, 'Course created successfully').send(res);
};

exports.update = async (req, res) => {
  const { params, body } = req.validated;
  const course = await courseService.update(params.id, body);
  new ApiResponse(200, course, 'Course updated successfully').send(res);
};

exports.remove = async (req, res) => {
  const course = await courseService.remove(req.validated.params.id);
  new ApiResponse(200, course, 'Course deleted successfully').send(res);
};
