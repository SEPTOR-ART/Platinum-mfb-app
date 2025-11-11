// This is a simplified model for demonstration purposes
// In a real application, you would use an ORM like Prisma or Sequelize

class User {
  constructor(data) {
    this.id = data.id;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.email = data.email;
    this.phone = data.phone;
    this.passwordHash = data.passwordHash;
    this.bvn = data.bvn || null;
    this.isEmailVerified = data.isEmailVerified || false;
    this.isPhoneVerified = data.isPhoneVerified || false;
    this.isBvnVerified = data.isBvnVerified || false;
    this.accountStatus = data.accountStatus || 'pending';
    this.failedLoginAttempts = data.failedLoginAttempts || 0;
    this.lastLoginAt = data.lastLoginAt || null;
    this.lockedUntil = data.lockedUntil || null;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Static methods to simulate database operations

  static async create(userData) {
    // In a real app, this would insert into the database
    const user = new User({
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    
    // Simulate saving to database
    console.log('Creating user:', user);
    return user;
  }

  static async findByEmail(email) {
    // In a real app, this would query the database
    // Simulating a found user for demonstration
    if (email === 'user@example.com') {
      return new User({
        id: '123e4567-e89b-12d3-a456-426614174000',
        firstName: 'John',
        lastName: 'Doe',
        email: 'user@example.com',
        phone: '+2348012345678',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S',
        isEmailVerified: true,
        isPhoneVerified: true,
        isBvnVerified: true,
        accountStatus: 'active',
        failedLoginAttempts: 0,
        lastLoginAt: new Date(),
      });
    }
    return null;
  }

  static async findByPhone(phone) {
    // In a real app, this would query the database
    // Simulating a found user for demonstration
    if (phone === '+2348012345678') {
      return new User({
        id: '123e4567-e89b-12d3-a456-426614174000',
        firstName: 'John',
        lastName: 'Doe',
        email: 'user@example.com',
        phone: '+2348012345678',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S',
        isEmailVerified: true,
        isPhoneVerified: true,
        isBvnVerified: true,
        accountStatus: 'active',
        failedLoginAttempts: 0,
        lastLoginAt: new Date(),
      });
    }
    return null;
  }

  static async findByEmailOrPhone(email, phone) {
    // In a real app, this would query the database
    // Simulating a check for existing user
    if (email === 'existing@example.com' || phone === '+2348098765432') {
      return new User({
        id: '123e4567-e89b-12d3-a456-426614174001',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'existing@example.com',
        phone: '+2348098765432',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S',
        isEmailVerified: false,
        isPhoneVerified: false,
        isBvnVerified: false,
        accountStatus: 'pending',
        failedLoginAttempts: 0,
      });
    }
    return null;
  }

  static async incrementFailedLoginAttempts(userId) {
    // In a real app, this would update the database
    console.log(`Incrementing failed login attempts for user ${userId}`);
    return true;
  }

  static async resetFailedLoginAttempts(userId) {
    // In a real app, this would update the database
    console.log(`Resetting failed login attempts for user ${userId}`);
    return true;
  }

  static async updateLastLogin(userId) {
    // In a real app, this would update the database
    console.log(`Updating last login timestamp for user ${userId}`);
    return true;
  }

  static async updatePhoneVerification(userId, isVerified) {
    // In a real app, this would update the database
    console.log(`Updating phone verification status for user ${userId} to ${isVerified}`);
    return true;
  }

  static async updateEmailVerification(userId, isVerified) {
    // In a real app, this would update the database
    console.log(`Updating email verification status for user ${userId} to ${isVerified}`);
    return true;
  }

  static async savePasswordResetToken(userId, token, expiry) {
    // In a real app, this would update the database
    console.log(`Saving password reset token for user ${userId}`);
    return true;
  }

  static async findByPasswordResetToken(token) {
    // In a real app, this would query the database
    // Simulating a found user for demonstration
    if (token === 'valid-reset-token') {
      return new User({
        id: '123e4567-e89b-12d3-a456-426614174000',
        firstName: 'John',
        lastName: 'Doe',
        email: 'user@example.com',
        phone: '+2348012345678',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S',
        resetTokenExpiry: new Date(Date.now() + 3600000), // 1 hour from now
      });
    }
    return null;
  }

  static async updatePassword(userId, hashedPassword) {
    // In a real app, this would update the database
    console.log(`Updating password for user ${userId}`);
    return true;
  }

  static async clearPasswordResetToken(userId) {
    // In a real app, this would update the database
    console.log(`Clearing password reset token for user ${userId}`);
    return true;
  }
}

module.exports = User;