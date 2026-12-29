const prisma = require('../config/prisma');
const paginate = require('../utils/pagination');
const buildSearch = require('../utils/search');

const include = {
  department: { select: { department_id: true, department_name: true } },
};

exports.findAll = ({ page, size, search, department_id }) =>
  paginate(
    prisma.course,
    {
      where: {
        department_id,
        ...buildSearch(search, (match) => [
          { course_name: match },
          { department: { department_name: match } },
        ]),
      },
      include,
      orderBy: { course_id: 'asc' },
    },
    { page, size }
  );

exports.findById = (id) =>
  prisma.course.findUnique({
    where: { course_id: id },
    include: { ...include, _count: { select: { enrollments: true } } },
  });

exports.create = (data) => prisma.course.create({ data, include });

exports.update = (id, data) => prisma.course.update({ where: { course_id: id }, data, include });

exports.remove = (id) => prisma.course.delete({ where: { course_id: id } });
