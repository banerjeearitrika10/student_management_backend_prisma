const express = require('express');
const enrollmentController = require('../controllers/enrollment.controller');
const validate = require('../middlewares/validate.middleware');
const { idParams } = require('../validators/common.validator');
const { listQuery, body, patchBody } = require('../validators/enrollment.validator');

const router = express.Router();

router
  .route('/')
  .get(validate({ query: listQuery }), enrollmentController.getAll)
  .post(validate({ body }), enrollmentController.create);

router
  .route('/:id')
  .get(validate({ params: idParams }), enrollmentController.getById)
  .put(validate({ params: idParams, body }), enrollmentController.update)
  .patch(validate({ params: idParams, body: patchBody }), enrollmentController.update)
  .delete(validate({ params: idParams }), enrollmentController.remove);

module.exports = router;
