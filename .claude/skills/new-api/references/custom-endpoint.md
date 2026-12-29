# Non-CRUD endpoint

Example of a non-CRUD endpoint, `GET /students/:id/courses`:

```js
// route
router
  .route('/:id/courses')
  .get(validate({ params: idParams, query: listQuery }), studentController.getCourses);

// controller
exports.getCourses = async (req, res) => {
  const { params, query } = req.validated;
  const { data, pagination } = await studentService.getCourses(params.id, query);
  new ApiResponse(200, data, 'Student courses fetched successfully', pagination).send(res);
};

// service
exports.getCourses = async (id, query) => {
  await exports.getById(id); // 404 if the student does not exist
  return enrollmentModel.findAll({ ...query, stu_id: id });
};
```
