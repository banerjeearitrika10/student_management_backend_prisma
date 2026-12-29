const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { databaseUrl } = require('./database');

const toDateOnly = (date) => (date ? date.toISOString().slice(0, 10) : null);

const adapter = new PrismaPg({ connectionString: databaseUrl });

// DATE columns are returned as "YYYY-MM-DD" and money as a fixed 2-decimal string.
const prisma = new PrismaClient({ adapter }).$extends({
  result: {
    student: {
      date_of_birth: {
        needs: { date_of_birth: true },
        compute: (student) => toDateOnly(student.date_of_birth),
      },
    },
    studentCourse: {
      enrollment_date: {
        needs: { enrollment_date: true },
        compute: (enrollment) => toDateOnly(enrollment.enrollment_date),
      },
    },
    course: {
      course_fee: {
        needs: { course_fee: true },
        compute: (course) => course.course_fee?.toFixed(2) ?? null,
      },
    },
  },
});

module.exports = prisma;
