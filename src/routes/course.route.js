const express = require('express');
const courseController = require('../controllers/course.controller');
const validate = require('../middlewares/validate.middleware');
const { idParams } = require('../validators/common.validator');
const { listQuery, body, patchBody } = require('../validators/course.validator');

const router = express.Router();

router
  .route('/')
  .get(validate({ query: listQuery }), courseController.getAll)
  .post(validate({ body }), courseController.create);

router
  .route('/:id')
  .get(validate({ params: idParams }), courseController.getById)
  .put(validate({ params: idParams, body }), courseController.update)
  .patch(validate({ params: idParams, body: patchBody }), courseController.update)
  .delete(validate({ params: idParams }), courseController.remove);

module.exports = router;
