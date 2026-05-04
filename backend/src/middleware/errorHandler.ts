import { Request, Response, NextFunction } from 'express'
import { logger } from '../utils/logger'
import { ApiResponse } from '../types'

export interface CustomError extends Error {
  statusCode?: number
  errors?: any[]
  code?: string | number
}

export const errorHandler = (
  error: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = error.statusCode || 500
  let message = error.message || 'Internal Server Error'

  // Log error details
  logger.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  })

  // Handle specific error types
  if (error.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation Error'
  } else if (error.name === 'CastError') {
    statusCode = 400
    message = 'Invalid ID format'
  } else if (error.name === 'MongoError' || error.name === 'MongoServerError') {
    statusCode = 500
    message = 'Database Error'
  } else if (error.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid token'
  } else if (error.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Token expired'
  } else if (error.code === 11000) {
    statusCode = 409
    message = 'Duplicate entry'
  }

  // Prepare response
  const response: ApiResponse = {
    success: false,
    error: message,
  }

  // Include validation errors if they exist
  if (error.errors) {
    response.data = { errors: error.errors }
  }

  // Don't expose stack trace in production
  if (process.env.NODE_ENV === 'development') {
    response.data = {
      ...response.data,
      stack: error.stack,
    }
  }

  res.status(statusCode).json(response)
}
