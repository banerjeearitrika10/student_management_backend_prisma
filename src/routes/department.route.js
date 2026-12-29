const express = require('express');
const departmentController = require('../controllers/department.controller');
const validate = require('../middlewares/validate.middleware');
const { idParams } = require('../validators/common.validator');
const { listQuery, body, patchBody } = require('../validators/department.validator');

const router = express.Router();

router
  .route('/')
  .get(validate({ query: listQuery }), departmentController.getAll)
  .post(validate({ body }), departmentController.create);

router
  .route('/:id')
  .get(validate({ params: idParams }), departmentController.getById)
  .put(validate({ params: idParams, body }), departmentController.update)
  .patch(validate({ params: idParams, body: patchBody }), departmentController.update)
  .delete(validate({ params: idParams }), departmentController.remove);

module.exports = router;
