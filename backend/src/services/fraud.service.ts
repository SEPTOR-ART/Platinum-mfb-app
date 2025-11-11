import { FraudDetectionContext, RiskAssessmentResult, RiskFactor } from '../types';
import logger from '../utils/logger.util';
import prisma from '../config/database';

/**
 * Fraud Detection & Risk Scoring Service
 * Analyzes login attempts and user behavior for suspicious activity
 */

class FraudDetectionService {
  /**
   * Assess risk for authentication attempt
   * @param context - Fraud detection context
   * @returns Risk assessment result
   */
  async assessRisk(context: FraudDetectionContext): Promise<RiskAssessmentResult> {
    const factors: RiskFactor[] = [];
    let totalScore = 0;

    // Factor 1: Device Recognition
    const deviceFactor = await this.assessDeviceRecognition(context);
    factors.push(deviceFactor);
    totalScore += deviceFactor.score * deviceFactor.weight;

    // Factor 2: Location Analysis
    const locationFactor = this.assessLocation(context);
    factors.push(locationFactor);
    totalScore += locationFactor.score * locationFactor.weight;

    // Factor 3: Time of Day
    const timeFactor = this.assessTimeOfDay();
    factors.push(timeFactor);
    totalScore += timeFactor.score * timeFactor.weight;

    // Factor 4: Login Velocity
    const velocityFactor = await this.assessLoginVelocity(context);
    factors.push(velocityFactor);
    totalScore += velocityFactor.score * velocityFactor.weight;

    // Factor 5: IP Reputation
    const ipFactor = this.assessIPReputation(context.ipAddress);
    factors.push(ipFactor);
    totalScore += ipFactor.score * ipFactor.weight;

    // Factor 6: Failed Attempts
    const failedAttemptsFactor = await this.assessFailedAttempts(context);
    factors.push(failedAttemptsFactor);
    totalScore += failedAttemptsFactor.score * failedAttemptsFactor.weight;

    // Determine risk level and action
    const riskLevel = this.calculateRiskLevel(totalScore);
    const action = this.determineAction(totalScore);
    const requireStepUp = totalScore >= 31;

    logger.info('Risk assessment completed', {
      identifier: context.identifier,
      totalScore,
      riskLevel,
      action,
    });

    return {
      riskScore: Math.round(totalScore),
      riskLevel,
      factors,
      requireStepUp,
      action,
    };
  }

  /**
   * Assess device recognition
   */
  private async assessDeviceRecognition(context: FraudDetectionContext): Promise<RiskFactor> {
    if (!context.userId) {
      return {
        factor: 'device_recognition',
        score: 20,
        weight: 0.25,
        description: 'New user registration - moderate risk',
      };
    }

    try {
      const deviceFingerprint = context.deviceInfo.deviceId;
      
      const knownDevice = await prisma.deviceFingerprint.findFirst({
        where: {
          userId: context.userId,
          deviceId: deviceFingerprint,
        },
      });

      if (knownDevice) {
        if (knownDevice.trusted) {
          return {
            factor: 'device_recognition',
            score: 0,
            weight: 0.25,
            description: 'Known and trusted device',
          };
        }
        return {
          factor: 'device_recognition',
          score: 10,
          weight: 0.25,
          description: 'Known but not yet trusted device',
          };
      }

      // Check for similar devices (same model, OS)
      const similarDevices = await prisma.deviceFingerprint.count({
        where: {
          userId: context.userId,
          deviceInfo: {
            path: ['model'],
            equals: context.deviceInfo.model,
          },
        },
      });

      if (similarDevices > 0) {
        return {
          factor: 'device_recognition',
          score: 30,
          weight: 0.25,
          description: 'New device but similar to known devices',
        };
      }

      return {
        factor: 'device_recognition',
        score: 50,
        weight: 0.25,
        description: 'Completely unknown device',
      };
    } catch (error) {
      logger.error('Device recognition assessment failed:', error);
      return {
        factor: 'device_recognition',
        score: 30,
        weight: 0.25,
        description: 'Unable to assess device',
      };
    }
  }

  /**
   * Assess location
   */
  private assessLocation(context: FraudDetectionContext): RiskFactor {
    if (!context.location || !context.location.country) {
      return {
        factor: 'location',
        score: 10,
        weight: 0.2,
        description: 'Location data unavailable',
      };
    }

    // Check if location is Nigeria
    if (context.location.country === 'Nigeria' || context.location.country === 'NG') {
      return {
        factor: 'location',
        score: 0,
        weight: 0.2,
        description: 'Login from Nigeria (expected)',
      };
    }

    // Login from different country
    return {
      factor: 'location',
      score: 60,
      weight: 0.2,
      description: `Login from ${context.location.country} (unusual)`,
    };
  }

  /**
   * Assess time of day
   */
  private assessTimeOfDay(): RiskFactor {
    const hour = new Date().getHours();

    // Normal hours: 6 AM - 11 PM
    if (hour >= 6 && hour < 23) {
      return {
        factor: 'time_of_day',
        score: 0,
        weight: 0.1,
        description: 'Login during normal hours',
      };
    }

    // Late night: 11 PM - 2 AM (slightly unusual)
    if ((hour >= 23 && hour < 24) || (hour >= 0 && hour < 2)) {
      return {
        factor: 'time_of_day',
        score: 15,
        weight: 0.1,
        description: 'Login during late night hours',
      };
    }

    // Very early morning: 2 AM - 6 AM (unusual)
    return {
      factor: 'time_of_day',
      score: 25,
      weight: 0.1,
      description: 'Login during unusual hours (2-6 AM)',
    };
  }

  /**
   * Assess login velocity
   */
  private async assessLoginVelocity(context: FraudDetectionContext): Promise<RiskFactor> {
    try {
      const oneMinuteAgo = new Date(Date.now() - 60 * 1000);

      const recentAttempts = await prisma.loginAttempt.count({
        where: {
          identifier: context.identifier,
          createdAt: {
            gte: oneMinuteAgo,
          },
        },
      });

      if (recentAttempts === 0) {
        return {
          factor: 'login_velocity',
          score: 0,
          weight: 0.15,
          description: 'Normal login velocity',
        };
      }

      if (recentAttempts <= 2) {
        return {
          factor: 'login_velocity',
          score: 20,
          weight: 0.15,
          description: `${recentAttempts} attempts in last minute`,
        };
      }

      return {
        factor: 'login_velocity',
        score: 70,
        weight: 0.15,
        description: `High velocity: ${recentAttempts} attempts in last minute`,
      };
    } catch (error) {
      logger.error('Login velocity assessment failed:', error);
      return {
        factor: 'login_velocity',
        score: 10,
        weight: 0.15,
        description: 'Unable to assess velocity',
      };
    }
  }

  /**
   * Assess IP reputation
   */
  private assessIPReputation(ipAddress: string): RiskFactor {
    // Known malicious IPs (in production, use external IP reputation service)
    const knownMaliciousIPs = ['0.0.0.0', '127.0.0.1'];
    
    if (knownMaliciousIPs.includes(ipAddress)) {
      return {
        factor: 'ip_reputation',
        score: 100,
        weight: 0.2,
        description: 'Known malicious IP address',
      };
    }

    // Check for VPN/Proxy indicators (simplified)
    // In production, integrate with services like IPQualityScore, MaxMind, etc.
    if (ipAddress.startsWith('10.') || ipAddress.startsWith('192.168.')) {
      return {
        factor: 'ip_reputation',
        score: 5,
        weight: 0.2,
        description: 'Private IP address',
      };
    }

    return {
      factor: 'ip_reputation',
      score: 0,
      weight: 0.2,
      description: 'Clean IP reputation',
    };
  }

  /**
   * Assess failed attempts
   */
  private async assessFailedAttempts(context: FraudDetectionContext): Promise<RiskFactor> {
    try {
      const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);

      const failedAttempts = await prisma.loginAttempt.count({
        where: {
          identifier: context.identifier,
          success: false,
          createdAt: {
            gte: last24Hours,
          },
        },
      });

      if (failedAttempts === 0) {
        return {
          factor: 'failed_attempts',
          score: 0,
          weight: 0.1,
          description: 'No recent failed attempts',
        };
      }

      if (failedAttempts <= 2) {
        return {
          factor: 'failed_attempts',
          score: 15,
          weight: 0.1,
          description: `${failedAttempts} failed attempts in 24 hours`,
        };
      }

      if (failedAttempts <= 5) {
        return {
          factor: 'failed_attempts',
          score: 40,
          weight: 0.1,
          description: `${failedAttempts} failed attempts in 24 hours`,
        };
      }

      return {
        factor: 'failed_attempts',
        score: 80,
        weight: 0.1,
        description: `High number of failures: ${failedAttempts} in 24 hours`,
      };
    } catch (error) {
      logger.error('Failed attempts assessment failed:', error);
      return {
        factor: 'failed_attempts',
        score: 10,
        weight: 0.1,
        description: 'Unable to assess failed attempts',
      };
    }
  }

  /**
   * Calculate risk level from score
   */
  private calculateRiskLevel(score: number): 'low' | 'medium' | 'high' {
    if (score < 31) return 'low';
    if (score < 61) return 'medium';
    return 'high';
  }

  /**
   * Determine action based on risk score
   */
  private determineAction(score: number): 'allow' | 'challenge' | 'block' {
    if (score < 31) return 'allow';
    if (score < 61) return 'challenge';
    return 'block';
  }

  /**
   * Log login attempt
   */
  async logLoginAttempt(
    identifier: string,
    ipAddress: string,
    deviceInfo: any,
    success: boolean,
    failureReason?: string,
    riskScore?: number,
    location?: any
  ): Promise<void> {
    try {
      await prisma.loginAttempt.create({
        data: {
          identifier,
          ipAddress,
          deviceInfo,
          success,
          failureReason,
          riskScore,
          location,
        },
      });
    } catch (error) {
      logger.error('Failed to log login attempt:', error);
    }
  }

  /**
   * Record or update device fingerprint
   */
  async recordDeviceFingerprint(
    userId: string,
    deviceId: string,
    deviceInfo: any,
    trusted: boolean = false
  ): Promise<void> {
    try {
      await prisma.deviceFingerprint.upsert({
        where: {
          userId_deviceId: {
            userId,
            deviceId,
          },
        },
        create: {
          userId,
          deviceId,
          deviceInfo,
          trusted,
          lastSeenAt: new Date(),
          firstSeenAt: new Date(),
        },
        update: {
          lastSeenAt: new Date(),
          deviceInfo,
          trusted,
        },
      });
    } catch (error) {
      logger.error('Failed to record device fingerprint:', error);
    }
  }

  /**
   * Check for impossible travel
   */
  async checkImpossibleTravel(
    userId: string,
    currentLocation: { latitude: number; longitude: number }
  ): Promise<boolean> {
    try {
      const lastLogin = await prisma.loginAttempt.findFirst({
        where: {
          identifier: userId,
          success: true,
          location: {
            not: null,
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      if (!lastLogin || !lastLogin.location) {
        return false;
      }

      const lastLocation = lastLogin.location as any;
      const timeDiff = (Date.now() - lastLogin.createdAt.getTime()) / 1000 / 3600; // hours

      // Calculate distance between locations (simplified Haversine formula)
      const distance = this.calculateDistance(
        lastLocation.latitude,
        lastLocation.longitude,
        currentLocation.latitude,
        currentLocation.longitude
      );

      // Average speed in km/h
      const speed = distance / timeDiff;

      // If speed > 800 km/h (typical plane speed), flag as impossible travel
      return speed > 800;
    } catch (error) {
      logger.error('Impossible travel check failed:', error);
      return false;
    }
  }

  /**
   * Calculate distance between two coordinates (Haversine formula)
   */
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}

export default new FraudDetectionService();
