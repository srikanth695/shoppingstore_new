import { AppError } from '../lib/errors.js'

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500
  err.status = err.status || 'error'

  if (process.env.NODE_ENV === 'development') {
    console.error('ERROR 💥', err)
  } else {
    console.error(err.stack)
  }

  res.status(err.statusCode).json({
    status: err.status,
    error: err.isOperational ? err.message : 'Internal server error'
  })
}

export default errorHandler
