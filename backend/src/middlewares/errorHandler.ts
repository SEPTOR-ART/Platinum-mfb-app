import { Request, Response, NextFunction } from 'express';
import { ErrorCode } from '../types';
import logger from '../utils/logger.util';

/**
 * Global Error Handler Middleware
 * Catches and formats all errors
 */

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Log error
  logger.error('Error occurred:', {
    error: error.message,
    stack: error.stack,
    path: req.path,
    method: req.method,
    body: req.body,
    ip: req.ip,
  });

  // Default error response
  let statusCode = 500;
  let errorCode = ErrorCode.INTERNAL_SERVER_ERROR;
  let message = 'An internal server error occurred';
  let details: any = undefined;

  // Handle specific error types
  if (error.name === 'ValidationError') {
    statusCode = 400;
    errorCode = ErrorCode.VALIDATION_ERROR;
    message = error.message;
    details = error.errors;
  } else if (error.name === 'UnauthorizedError') {
    statusCode = 401;
    errorCode = ErrorCode.AUTH_TOKEN_INVALID;
    message = 'Invalid or expired token';
  } else if (error.name === 'ForbiddenError') {
    statusCode = 403;
    errorCode = ErrorCode.AUTH_ACCOUNT_SUSPENDED;
    message = error.message || 'Access forbidden';
  } else if (error.name === 'NotFoundError') {
    statusCode = 404;
    message = error.message || 'Resource not found';
  } else if (error.code === 'P2002') {
    // Prisma unique constraint violation
    statusCode = 409;
    message = 'Resource already exists';
    details = { field: error.meta?.target };
  } else if (error.code === 'P2025') {
    // Prisma record not found
    statusCode = 404;
    message = 'Resource not found';
  }

  // Don't expose internal errors in production
  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
    message = 'An internal server error occurred';
    details = undefined;
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message,
      timestamp: new Date().toISOString(),
      details,
    },
  });
};

/**
 * 404 Not Found Handler
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
      timestamp: new Date().toISOString(),
    },
  });
};

/**
 * Async handler wrapper to catch errors in async route handlers
 */
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
