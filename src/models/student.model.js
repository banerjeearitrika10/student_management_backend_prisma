const prisma = require('../config/prisma');
const paginate = require('../utils/pagination');
const buildSearch = require('../utils/search');

const include = {
  department: { select: { department_id: true, department_name: true } },
};

exports.findAll = ({ page, size, search, department_id }) =>
  paginate(
    prisma.student,
    {
      where: {
        department_id,
        ...buildSearch(search, (match) => [
          { first_name: match },
          { last_name: match },
          { email: match },
          { department: { department_name: match } },
        ]),
      },
      include,
      orderBy: { stu_id: 'asc' },
    },
    { page, size }
  );

exports.findById = (id) =>
  prisma.student.findUnique({
    where: { stu_id: id },
    include: {
      ...include,
      enrollments: {
        select: {
          student_course_id: true,
          enrollment_date: true,
          course: { select: { course_id: true, course_name: true } },
        },
        orderBy: { student_course_id: 'asc' },
      },
    },
  });

exports.create = (data) => prisma.student.create({ data, include });

exports.update = (id, data) => prisma.student.update({ where: { stu_id: id }, data, include });

exports.remove = (id) => prisma.student.delete({ where: { stu_id: id } });
