const prisma = require('../config/prisma');
const paginate = require('../utils/pagination');
const buildSearch = require('../utils/search');

const include = {
  student: { select: { stu_id: true, first_name: true, last_name: true, email: true } },
  course: { select: { course_id: true, course_name: true } },
};

exports.findAll = ({ page, size, search, stu_id, course_id }) =>
  paginate(
    prisma.studentCourse,
    {
      where: {
        stu_id,
        course_id,
        ...buildSearch(search, (match) => [
          { student: { first_name: match } },
          { student: { last_name: match } },
          { student: { email: match } },
          { course: { course_name: match } },
        ]),
      },
      include,
      orderBy: { student_course_id: 'asc' },
    },
    { page, size }
  );

exports.findById = (id) =>
  prisma.studentCourse.findUnique({ where: { student_course_id: id }, include });

exports.create = (data) => prisma.studentCourse.create({ data, include });

exports.update = (id, data) =>
  prisma.studentCourse.update({ where: { student_course_id: id }, data, include });

exports.remove = (id) => prisma.studentCourse.delete({ where: { student_course_id: id } });
