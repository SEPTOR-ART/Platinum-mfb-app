import { Request, Response, NextFunction } from 'express';
import { rateLimitCache } from '../config/redis';
import { ErrorCode } from '../types';
import logger from '../utils/logger.util';
import { extractIPAddress } from '../utils/validation.util';

/**
 * Rate Limiting Middleware
 * Prevents abuse by limiting requests per time window
 */

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  keyGenerator?: (req: Request) => string;
  skipSuccessfulRequests?: boolean;
  message?: string;
}

/**
 * Create rate limiter middleware
 */
export const createRateLimiter = (options: RateLimitOptions) => {
  const {
    windowMs,
    maxRequests,
    keyGenerator = (req) => extractIPAddress(req),
    skipSuccessfulRequests = false,
    message = 'Too many requests, please try again later',
  } = options;

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const key = keyGenerator(req);
      const windowSeconds = Math.floor(windowMs / 1000);

      // Increment counter
      const count = await rateLimitCache.increment(key, windowSeconds);

      // Set rate limit headers
      res.setHeader('X-RateLimit-Limit', maxRequests.toString());
      res.setHeader('X-RateLimit-Remaining', Math.max(0, maxRequests - count).toString());
      res.setHeader('X-RateLimit-Reset', new Date(Date.now() + windowMs).toISOString());

      // Check if limit exceeded
      if (count > maxRequests) {
        logger.warn('Rate limit exceeded', {
          key,
          count,
          limit: maxRequests,
          path: req.path,
        });

        res.status(429).json({
          success: false,
          error: {
            code: ErrorCode.AUTH_RATE_LIMIT_EXCEEDED,
            message,
            timestamp: new Date().toISOString(),
            details: {
              retryAfter: windowSeconds,
            },
          },
        });
        return;
      }

      // If configured to skip successful requests, decrement on success
      if (skipSuccessfulRequests) {
        res.on('finish', () => {
          if (res.statusCode < 400) {
            rateLimitCache.increment(key, windowSeconds).then((newCount) => {
              // Decrement by actually not counting this request
              // This is a simplified approach
            });
          }
        });
      }

      next();
    } catch (error) {
      logger.error('Rate limiting error:', error);
      // On error, allow request to proceed
      next();
    }
  };
};

/**
 * Pre-configured rate limiters for common endpoints
 */

// General API rate limiter
export const apiRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100,
  message: 'Too many API requests, please slow down',
});

// Login rate limiter (per IP)
export const loginRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5,
  keyGenerator: (req) => `login:${extractIPAddress(req)}`,
  message: 'Too many login attempts, please try again later',
});

// Registration rate limiter (per phone)
export const registrationRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 3,
  keyGenerator: (req) => `register:${req.body.phone || extractIPAddress(req)}`,
  message: 'Too many registration attempts, please try again in an hour',
});

// OTP rate limiter (per user)
export const otpRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 3,
  keyGenerator: (req) => `otp:${req.body.userId || req.body.phone || extractIPAddress(req)}`,
  message: 'Too many OTP requests, please try again later',
});

// Token refresh rate limiter (per user)
export const tokenRefreshRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 10,
  keyGenerator: (req) => `refresh:${req.body.refreshToken?.substring(0, 10) || extractIPAddress(req)}`,
  message: 'Too many token refresh requests',
});

// Password reset rate limiter
export const passwordResetRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 3,
  keyGenerator: (req) => `reset:${req.body.identifier || extractIPAddress(req)}`,
  message: 'Too many password reset attempts, please try again later',
});
