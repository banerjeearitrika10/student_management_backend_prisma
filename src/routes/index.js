const express = require('express');

const router = express.Router();

router.use('/departments', require('./department.route'));
router.use('/students', require('./student.route'));
router.use('/courses', require('./course.route'));
router.use('/enrollments', require('./enrollment.route'));

module.exports = router;
