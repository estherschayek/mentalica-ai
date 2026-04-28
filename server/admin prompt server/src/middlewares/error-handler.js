class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message)
    this.statusCode = statusCode
    this.details = details
  }
}

function notFoundHandler(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404))
}

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500

  if (statusCode >= 500) {
    console.error(error)
  }

  res.status(statusCode).json({
    message: error.message || "Internal server error",
    details: error.details,
  })
}

module.exports = {
  AppError,
  errorHandler,
  notFoundHandler,
}
