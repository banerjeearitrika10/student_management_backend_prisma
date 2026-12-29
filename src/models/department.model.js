const prisma = require('../config/prisma');
const paginate = require('../utils/pagination');
const buildSearch = require('../utils/search');

exports.findAll = ({ page, size, search }) =>
  paginate(
    prisma.department,
    {
      where: buildSearch(search, (match) => [{ department_name: match }, { hod_name: match }]),
      orderBy: { department_id: 'asc' },
    },
    { page, size }
  );

exports.findById = (id) =>
  prisma.department.findUnique({
    where: { department_id: id },
    include: { _count: { select: { students: true, courses: true } } },
  });

exports.create = (data) => prisma.department.create({ data });

exports.update = (id, data) => prisma.department.update({ where: { department_id: id }, data });

exports.remove = (id) => prisma.department.delete({ where: { department_id: id } });
