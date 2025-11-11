import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.util';
import { AuthenticatedRequest, ErrorCode, ApiError } from '../types';
import logger from '../utils/logger.util';
import { extractIPAddress } from '../utils/validation.util';

/**
 * Authentication Middleware
 * Verifies JWT token and attaches user info to request
 */

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: {
          code: ErrorCode.AUTH_TOKEN_INVALID,
          message: 'No authentication token provided',
          timestamp: new Date().toISOString(),
        },
      });
      return;
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const payload = verifyAccessToken(token);

    if (!payload) {
      res.status(401).json({
        success: false,
        error: {
          code: ErrorCode.AUTH_TOKEN_EXPIRED,
          message: 'Invalid or expired token',
          timestamp: new Date().toISOString(),
        },
      });
      return;
    }

    // Attach user info to request
    req.user = payload;
    req.sessionId = payload.sessionId;

    logger.debug('Authentication successful', {
      userId: payload.userId,
      sessionId: payload.sessionId,
    });

    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    res.status(401).json({
      success: false,
      error: {
        code: ErrorCode.AUTH_TOKEN_INVALID,
        message: 'Authentication failed',
        timestamp: new Date().toISOString(),
      },
    });
  }
};

/**
 * Optional authentication middleware
 * Attaches user if token is valid, but doesn't require it
 */
export const optionalAuthenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const payload = verifyAccessToken(token);
      
      if (payload) {
        req.user = payload;
        req.sessionId = payload.sessionId;
      }
    }

    next();
  } catch (error) {
    // Don't fail, just continue without user info
    next();
  }
};

/**
 * Check if user account is active
 */
export const requireActiveAccount = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: {
          code: ErrorCode.AUTH_TOKEN_INVALID,
          message: 'Authentication required',
          timestamp: new Date().toISOString(),
        },
      });
      return;
    }

    if (req.user.accountStatus !== 'active') {
      res.status(403).json({
        success: false,
        error: {
          code: ErrorCode.AUTH_ACCOUNT_SUSPENDED,
          message: `Account is ${req.user.accountStatus}`,
          timestamp: new Date().toISOString(),
        },
      });
      return;
    }

    next();
  } catch (error) {
    logger.error('Account status check error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: ErrorCode.INTERNAL_SERVER_ERROR,
        message: 'Internal server error',
        timestamp: new Date().toISOString(),
      },
    });
  }
};
