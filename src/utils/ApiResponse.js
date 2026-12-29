class ApiResponse {
  constructor(statusCode, data = null, message = 'Success', pagination = null) {
    this.statusCode = statusCode;
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;

    if (pagination) {
      this.pagination = pagination;
    }
  }

  send(res) {
    return res.status(this.statusCode).json(this);
  }
}

module.exports = ApiResponse;
