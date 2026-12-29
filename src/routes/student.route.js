const express = require('express');
const studentController = require('../controllers/student.controller');
const validate = require('../middlewares/validate.middleware');
const { idParams } = require('../validators/common.validator');
const { listQuery, body, patchBody } = require('../validators/student.validator');

const router = express.Router();

router
  .route('/')
  .get(validate({ query: listQuery }), studentController.getAll)
  .post(validate({ body }), studentController.create);

router
  .route('/:id')
  .get(validate({ params: idParams }), studentController.getById)
  .put(validate({ params: idParams, body }), studentController.update)
  .patch(validate({ params: idParams, body: patchBody }), studentController.update)
  .delete(validate({ params: idParams }), studentController.remove);

module.exports = router;
