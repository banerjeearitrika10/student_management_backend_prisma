const { Prisma } = require('@prisma/client');
const ApiError = require('../utils/ApiError');

// The pg adapter reports the violated index by name; these are PostgreSQL's default names.
const DUPLICATE_MESSAGES = {
  departments_department_name_key: 'A department with this name already exists',
  courses_course_name_key: 'A course with this name already exists',
  student_email_key: 'A student with this email already exists',
  student_courses_stu_id_course_id_key: 'Student is already enrolled in this course',
};

const duplicateMessage = (error) => {
  const index = error.meta?.driverAdapterError?.cause?.constraint?.index;
  return DUPLICATE_MESSAGES[index] ?? 'Record already exists';
};

const fromPrismaError = (error) => {
  switch (error.code) {
    case 'P2002':
      return new ApiError(409, duplicateMessage(error));
    case 'P2003':
      return new ApiError(409, 'Operation conflicts with a related record');
    case 'P2025':
      return new ApiError(404, 'Record not found');
    default:
      return null;
  }
};

const normalize = (error) => {
  if (error instanceof ApiError) return error;

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const mapped = fromPrismaError(error);
    if (mapped) return mapped;
  }

  // Client errors raised by Express itself, e.g. malformed JSON or a too large body.
  if (error.expose && error.statusCode >= 400 && error.statusCode < 500) {
    return new ApiError(error.statusCode, error.message);
  }

  return new ApiError(500, 'Internal server error');
};

// Express identifies error handlers by their four parameters.
// eslint-disable-next-line no-unused-vars
module.exports = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  const { statusCode, message, errors } = normalize(error);

  if (statusCode >= 500) {
    console.error(`${req.method} ${req.path}`, error);
  }

  return res.status(statusCode).json({ statusCode, success: false, message, errors });
};
