const redis = require('redis');

// Create Redis client
const redisClient = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
});

redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});

// Connect to Redis
redisClient.connect().catch(console.error);

/**
 * Rate limiting middleware
 * @param {Object} options - Rate limiting options
 * @param {number} options.windowMs - Window time in milliseconds
 * @param {number} options.max - Maximum requests per window
 * @param {string} options.message - Error message when rate limit is exceeded
 */
const rateLimiter = (options = {}) => {
  const windowMs = options.windowMs || 15 * 60 * 1000; // 15 minutes default
  const max = options.max || 100; // 100 requests default
  const message = options.message || 'Too many requests, please try again later';

  return async (req, res, next) => {
    try {
      // Use IP address as key
      const key = `rate_limit:${req.ip}`;
      
      // Get current count from Redis
      let current = await redisClient.get(key);
      
      if (current === null) {
        // First request in window, set key with expiration
        await redisClient.setEx(key, Math.floor(windowMs / 1000), '1');
        req.rateLimit = {
          current: 1,
          remaining: max - 1,
          resetTime: Date.now() + windowMs,
        };
        next();
      } else {
        current = parseInt(current);
        
        if (current >= max) {
          // Rate limit exceeded
          return res.status(429).json({
            success: false,
            error: {
              message: message,
              details: {
                limit: max,
                window: windowMs,
              },
            },
          });
        }
        
        // Increment count
        const newCount = await redisClient.incr(key);
        req.rateLimit = {
          current: newCount,
          remaining: max - newCount,
          resetTime: Date.now() + windowMs,
        };
        next();
      }
    } catch (error) {
      console.error('Rate limiting error:', error);
      // If Redis fails, allow the request to proceed
      next();
    }
  };
};

/**
 * Authentication rate limiter (stricter limits)
 */
exports.authRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many authentication attempts, please try again later',
});

/**
 * General API rate limiter
 */
exports.apiRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests
  message: 'Too many requests, please try again later',
});

/**
 * Strict rate limiter for sensitive operations
 */
exports.strictRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests
  message: 'Too many requests, please try again later',
});

module.exports = rateLimiter;