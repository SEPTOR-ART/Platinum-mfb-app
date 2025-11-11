# User Authentication & Authorization - Design Document

## Overview

This document defines the strategic design for the User Authentication and Authorization module of the Platinum Microfinance Bank mobile banking application. This module serves as the security foundation for all banking operations, ensuring secure user onboarding, identity verification, and session management in compliance with CBN regulations and NDPR requirements.

## Strategic Objectives

### Primary Goals
- Establish secure user identity through multi-factor verification (phone, email, BVN)
- Provide frictionless authentication experience while maintaining banking-grade security
- Prevent unauthorized access through intelligent threat detection and account protection
- Support regulatory compliance for Nigerian financial services (CBN, NDPR, PCI-DSS)
- Enable seamless session management across device lifecycle events

### Success Metrics
- User registration completion rate: ≥ 85%
- Authentication success rate: ≥ 99% for legitimate users
- Failed fraud attempt detection rate: ≥ 95%
- Session token refresh success rate: ≥ 99.9%
- Average login time: ≤ 2 seconds (biometric), ≤ 5 seconds (password)

## System Architecture

### High-Level Component Architecture

```mermaid
graph TB
    subgraph "Mobile App Layer"
        UI[Authentication UI]
        BIO[Biometric Module]
        SEC[Secure Storage]
    end
    
    subgraph "API Gateway Layer"
        GW[API Gateway]
        RL[Rate Limiter]
        VAL[Request Validator]
    end
    
    subgraph "Authentication Service"
        AUTH[Auth Controller]
        JWT[Token Manager]
        SESSION[Session Manager]
        FRAUD[Fraud Detection]
    end
    
    subgraph "Verification Services"
        PHONE[Phone Verifier]
        EMAIL[Email Verifier]
        BVN[BVN Validator]
    end
    
    subgraph "External Systems"
        NIBSS[NIBSS API]
        SMS[SMS Gateway]
        MAIL[Email Service]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
        CACHE[(Redis Cache)]
        KEYSTORE[Secure Key Store]
    end
    
    UI --> GW
    BIO --> UI
    SEC --> UI
    GW --> RL
    RL --> VAL
    VAL --> AUTH
    AUTH --> JWT
    AUTH --> SESSION
    AUTH --> FRAUD
    AUTH --> PHONE
    AUTH --> EMAIL
    AUTH --> BVN
    PHONE --> SMS
    EMAIL --> MAIL
    BVN --> NIBSS
    SESSION --> CACHE
    AUTH --> DB
    JWT --> KEYSTORE
```

### Component Responsibilities

| Component | Responsibility | Technology Consideration |
|-----------|---------------|-------------------------|
| Authentication UI | User interaction, input collection, biometric trigger | React Native with secure input fields |
| Biometric Module | Fingerprint/Face ID authentication | react-native-biometrics |
| Secure Storage | Token and credential storage | react-native-keychain |
| API Gateway | Request routing, TLS termination, certificate pinning | Express.js/FastAPI with Nginx |
| Rate Limiter | Prevent brute force attacks, API throttling | Redis-based sliding window |
| Auth Controller | Business logic orchestration, validation | Node.js/Python service |
| Token Manager | JWT generation, validation, refresh | JWT library with RSA-256 |
| Session Manager | Active session tracking, timeout enforcement | Redis with TTL |
| Fraud Detection | Anomaly detection, device fingerprinting | Rule engine + ML model |
| Phone/Email Verifier | OTP generation, delivery, validation | Time-based OTP with 5-min expiry |
| BVN Validator | Identity verification via NIBSS | NIBSS API integration |

## User Registration Flow

### Registration Process Strategy

The registration process follows a progressive verification model, allowing users to create an account quickly while completing full verification asynchronously to meet KYC requirements.

```mermaid
stateDiagram-v2
    [*] --> PhoneEntry
    PhoneEntry --> OTPVerification: Submit phone
    OTPVerification --> EmailEntry: OTP valid
    OTPVerification --> PhoneEntry: OTP invalid (retry)
    EmailEntry --> EmailVerification: Submit email
    EmailVerification --> PasswordCreation: Email verified
    EmailVerification --> EmailEntry: Verification failed
    PasswordCreation --> BVNEntry: Password set
    BVNEntry --> BVNValidation: Submit BVN
    BVNValidation --> SecuritySetup: BVN valid
    BVNValidation --> BVNEntry: BVN invalid
    SecuritySetup --> BiometricSetup: Questions answered
    BiometricSetup --> RegistrationComplete: Setup complete
    BiometricSetup --> RegistrationComplete: Skip biometric
    RegistrationComplete --> [*]
```

### Registration Stages

#### Stage 1: Phone Number Verification
- **Purpose**: Establish primary communication channel and prevent duplicate accounts
- **Process Flow**:
  - User enters phone number with country code validation
  - System checks for existing account with same phone number
  - Generate 6-digit OTP with 5-minute expiry
  - Send OTP via SMS gateway
  - User enters OTP within allowed timeframe
  - Maximum 3 OTP attempts before lockout (15-minute cooldown)
  - Track OTP generation to prevent SMS flooding
  
- **Validation Rules**:
  - Nigerian phone format: +234 followed by 10 digits
  - No VoIP or temporary numbers allowed
  - Rate limit: 3 OTP requests per phone per hour

#### Stage 2: Email Verification
- **Purpose**: Secondary communication channel and password recovery
- **Process Flow**:
  - User enters email address
  - System validates email format and checks for duplicates
  - Send verification link via email service
  - Link valid for 24 hours
  - User clicks link to verify email
  - Automatic redirect to mobile app or confirmation page
  
- **Validation Rules**:
  - Standard email format validation
  - Domain MX record verification
  - Disposable email domain blocking

#### Stage 3: BVN Validation
- **Purpose**: Comply with CBN KYC requirements and verify real identity
- **Process Flow**:
  - User enters 11-digit BVN
  - System calls NIBSS BVN verification API
  - Retrieve name, date of birth, phone number from BVN record
  - Cross-check phone number against registered phone
  - Flag mismatches for manual review
  - Store BVN hash (not plain text) for future reference
  
- **Validation Rules**:
  - BVN must be 11 digits
  - BVN cannot be associated with another active account
  - Name matching threshold: ≥ 80% similarity
  - Date of birth must indicate age ≥ 18 years

#### Stage 4: Password Creation
- **Purpose**: Establish primary authentication credential
- **Complexity Requirements**:
  - Minimum 8 characters, maximum 128 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one numeric digit
  - At least one special character from allowed set
  - Cannot contain user's name, email, or phone number
  - Cannot match common weak passwords (dictionary check)
  
- **Security Measures**:
  - Password strength indicator in UI
  - Hash using bcrypt with cost factor 12 or Argon2
  - Never store or transmit plain text password
  - Password confirmation field to prevent typos

#### Stage 5: Security Questions Setup
- **Purpose**: Account recovery mechanism when primary methods fail
- **Requirements**:
  - User selects 3 questions from predefined list
  - Answers must be at least 3 characters
  - Answers stored as case-insensitive hash
  - Questions cover different categories (personal, historical, preferences)
  
- **Question Categories**:
  - Personal history (first school, childhood friend)
  - Family information (mother's maiden name, father's middle name)
  - Memorable events (first car, favorite teacher)

#### Stage 6: Biometric Setup
- **Purpose**: Enable fast, secure authentication for future logins
- **Process Flow**:
  - Check device biometric capability
  - Request biometric enrollment permission
  - User authenticates with device biometric
  - Store biometric enablement flag (no biometric data stored)
  - Allow skip option for later setup
  
- **Platform Integration**:
  - iOS: Face ID / Touch ID via LocalAuthentication framework
  - Android: BiometricPrompt API for fingerprint/face
  - Fallback to password if biometric fails

### Registration Data Model

| Entity | Attributes | Purpose |
|--------|-----------|---------|
| users | id, email, phone, password_hash, bvn_hash, first_name, last_name, date_of_birth | Core user identity |
| users | is_email_verified, is_phone_verified, is_bvn_verified | Verification status tracking |
| users | account_status, failed_login_attempts, locked_until | Account security state |
| users | created_at, updated_at, last_login_at | Audit trail |
| user_security | user_id, transaction_pin_hash, biometric_enabled | Security credentials |
| user_security | security_questions (JSONB), two_factor_enabled | Recovery and MFA |
| verification_attempts | user_id, verification_type, attempt_count, last_attempt_at | Rate limiting |

## Login System

### Authentication Strategy

The system supports multiple authentication methods with risk-based decisioning to balance security and user experience.

```mermaid
graph TD
    START[User Opens App] --> CHECK{Has Active Session?}
    CHECK -->|Yes| VALIDATE[Validate Session Token]
    CHECK -->|No| METHOD{Select Auth Method}
    
    VALIDATE -->|Valid| DASHBOARD[Navigate to Dashboard]
    VALIDATE -->|Expired| REFRESH{Refresh Token Valid?}
    
    REFRESH -->|Yes| NEW_TOKEN[Issue New Access Token]
    REFRESH -->|No| METHOD
    
    NEW_TOKEN --> DASHBOARD
    
    METHOD -->|Biometric| BIO[Biometric Auth]
    METHOD -->|Password| CRED[Enter Credentials]
    
    BIO -->|Success| RISK[Risk Assessment]
    BIO -->|Failed| BIO_RETRY{Retry Count < 3?}
    
    BIO_RETRY -->|Yes| BIO
    BIO_RETRY -->|No| CRED
    
    CRED --> VERIFY[Verify Credentials]
    VERIFY -->|Invalid| FAIL_COUNT{Attempts < 5?}
    VERIFY -->|Valid| RISK
    
    FAIL_COUNT -->|Yes| CRED
    FAIL_COUNT -->|No| LOCK[Lock Account]
    
    RISK -->|Low Risk| TOKEN[Generate Tokens]
    RISK -->|Medium Risk| OTP[Require OTP]
    RISK -->|High Risk| BLOCK[Block Login]
    
    OTP -->|Valid| TOKEN
    OTP -->|Invalid| CRED
    
    TOKEN --> SESSION[Create Session]
    SESSION --> DASHBOARD
    
    LOCK --> NOTIFY[Send Alert]
    BLOCK --> NOTIFY
```

### Authentication Methods

#### Method 1: Biometric Authentication
- **Use Case**: Returning users on registered devices
- **Flow**:
  - User opens app and sees biometric prompt
  - System validates device binding
  - User authenticates with fingerprint/face
  - System retrieves encrypted credentials from secure storage
  - Generate session tokens without password entry
  
- **Security Considerations**:
  - Device binding prevents biometric use on new devices
  - Biometric authentication tied to device hardware
  - Automatic fallback to password after 3 failed attempts
  - Re-authentication required after app backgrounded for > 3 minutes

#### Method 2: Password Authentication
- **Use Case**: First-time login, new device, biometric unavailable
- **Flow**:
  - User enters email/phone and password
  - System validates credentials against stored hash
  - Check account status (active, locked, suspended)
  - Increment failed attempt counter on failure
  - Trigger account lockout after 5 consecutive failures
  
- **Failed Login Protection**:
  - Track attempts per user and per IP address
  - Progressive delays: 1st fail (0s), 2nd (2s), 3rd (5s), 4th (10s), 5th (lockout)
  - Temporary lockout for 30 minutes after 5 failures
  - Send alert notification on lockout
  - Admin unlock or automatic unlock after timeout

#### Method 3: Step-Up Authentication
- **Trigger Conditions**:
  - Login from new device
  - Login from unusual location
  - Login after extended inactivity (> 30 days)
  - Multiple failed attempts from same IP
  - High-value transaction initiation
  
- **Additional Verification**:
  - SMS OTP to registered phone number
  - Email OTP to verified email
  - Security question challenge
  - Device authorization workflow

### Token Management Strategy

#### Access Token Design
- **Purpose**: Short-lived credential for API requests
- **Specifications**:
  - Format: JWT (JSON Web Token)
  - Algorithm: RS256 (RSA with SHA-256)
  - Expiry: 15 minutes
  - Claims: user_id, email, roles, issued_at, expires_at, device_id
  - Signature: Private key signing, public key verification
  
- **Security Features**:
  - Cannot be revoked (short expiry mitigates risk)
  - Stateless validation (no database lookup needed)
  - Include device fingerprint in claims
  - Embed transaction limits and permissions

#### Refresh Token Design
- **Purpose**: Long-lived credential to obtain new access tokens
- **Specifications**:
  - Format: Random 256-bit cryptographic token
  - Expiry: 7 days
  - Storage: Database with user and device association
  - Single-use: Revoked immediately after use (rotation)
  
- **Security Features**:
  - Can be revoked individually or in bulk
  - Rotation on every refresh (new token issued, old one invalidated)
  - Family detection to prevent token replay attacks
  - Automatic revocation on suspicious activity

#### Token Refresh Flow

```mermaid
sequenceDiagram
    participant App
    participant API
    participant TokenService
    participant Database
    
    App->>API: API Request with Expired Access Token
    API->>App: 401 Unauthorized (Token Expired)
    App->>API: Refresh Request with Refresh Token
    API->>TokenService: Validate Refresh Token
    TokenService->>Database: Check Token Validity
    Database->>TokenService: Token Found & Valid
    TokenService->>Database: Revoke Old Refresh Token
    TokenService->>TokenService: Generate New Access Token
    TokenService->>TokenService: Generate New Refresh Token
    TokenService->>Database: Store New Refresh Token
    TokenService->>API: Return Token Pair
    API->>App: New Access & Refresh Tokens
    App->>API: Retry Original Request
```

### Device Fingerprinting

**Purpose**: Identify and track devices to detect anomalies and prevent unauthorized access

**Fingerprint Components**:

| Component | Description | Reliability |
|-----------|-------------|-------------|
| Device ID | Unique hardware identifier | High |
| OS Version | Operating system and version | Medium |
| App Version | Application version | Medium |
| Screen Resolution | Device screen dimensions | Low |
| Timezone | Device timezone setting | Low |
| IP Address | Network IP address | Low (dynamic) |
| Location | GPS coordinates (if permitted) | Medium |

**Usage**:
- Generate fingerprint hash on first login
- Store association with user account
- Compare on subsequent logins
- Flag new devices for additional verification
- Allow users to view and revoke trusted devices

## Session Management

### Session Lifecycle Strategy

Sessions represent authenticated user interactions and must be managed to balance security (force logout) and convenience (maintain access).

### Session States

```mermaid
stateDiagram-v2
    [*] --> Created: Successful Login
    Created --> Active: API Activity
    Active --> Active: Continued Activity
    Active --> Idle: No Activity (30s)
    Idle --> Active: User Interaction
    Idle --> Warning: Idle (2 min)
    Warning --> Active: User Interaction
    Warning --> Expired: Timeout (3 min)
    Active --> Expired: Manual Logout
    Created --> Expired: Token Expiry
    Expired --> [*]
```

### Session Configuration

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| Idle Timeout | 3 minutes | Balance security vs usability for banking app |
| Warning Threshold | 2 minutes | Give 1-minute warning before logout |
| Max Session Duration | 24 hours | Force re-authentication daily |
| Concurrent Sessions | 1 device (configurable) | Prevent account sharing, detect compromise |
| Session Storage | Redis with TTL | Fast lookup, automatic cleanup |

### Session Data Model

**Session Attributes**:
- session_id: Unique session identifier
- user_id: Associated user account
- access_token: Current JWT access token
- refresh_token: Current refresh token reference
- device_id: Device fingerprint hash
- device_info: Device metadata (OS, app version, model)
- ip_address: Client IP address
- last_activity_at: Timestamp of last API call
- created_at: Session creation time
- expires_at: Absolute expiration time

### Inactivity Detection

**Client-Side**:
- Monitor user interactions (touch, scroll, keyboard)
- Track time since last interaction
- Display warning modal at 2-minute mark
- Auto-logout and clear tokens at 3 minutes
- Send heartbeat requests during active use

**Server-Side**:
- Update last_activity_at on each authenticated request
- Periodic cleanup job removes expired sessions
- Reject requests from sessions exceeding idle timeout
- Emit session expiry event for audit logging

### Concurrent Session Handling

**Single Session Mode** (Default):
- New login invalidates all previous sessions
- User receives notification on other devices
- Forces logout on previously active device
- Prevents account sharing and credential theft

**Multi-Session Mode** (Optional):
- Allow up to 3 concurrent sessions
- User can view active sessions in settings
- Remote logout capability for individual sessions
- Alert on new session creation from unknown device

## Account Protection Mechanisms

### Failed Login Protection

**Progressive Delays**:
- Attempt 1: Immediate response
- Attempt 2: 2-second delay
- Attempt 3: 5-second delay
- Attempt 4: 10-second delay
- Attempt 5: Account lockout

**Lockout Policy**:
- Duration: 30 minutes
- Notification: SMS and email alert sent
- Unlock Options:
  - Automatic after timeout
  - Password reset flow
  - Customer service intervention
  - Security question verification

### Suspicious Activity Detection

**Risk Indicators**:

| Indicator | Risk Level | Action |
|-----------|-----------|--------|
| Login from new country | High | Require OTP + email confirmation |
| Login from new device | Medium | Require OTP |
| Login after 30+ days inactivity | Medium | Require security question |
| Rapid failed attempts from multiple IPs | High | Block account, alert fraud team |
| Login during unusual hours | Low | Log for pattern analysis |
| Impossible travel (location change) | High | Require full re-authentication |
| User agent mismatch | Medium | Challenge with OTP |

**Fraud Scoring Model**:
- Each login request receives risk score (0-100)
- Score based on weighted indicators
- Score < 30: Normal login flow
- Score 30-60: Step-up authentication
- Score > 60: Block login, manual review required

### Account Recovery

#### Forgot Password Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant API
    participant Email
    participant Database
    
    User->>App: Click "Forgot Password"
    App->>API: Submit Email/Phone
    API->>Database: Verify Account Exists
    Database->>API: Account Found
    API->>API: Generate Reset Token (1-hour expiry)
    API->>Database: Store Reset Token
    API->>Email: Send Reset Link
    Email->>User: Receive Email
    User->>App: Click Reset Link
    App->>API: Validate Reset Token
    API->>Database: Check Token Validity
    Database->>API: Token Valid
    API->>App: Show Password Reset Form
    User->>App: Enter New Password
    App->>API: Submit New Password + Token
    API->>API: Validate Password Complexity
    API->>Database: Update Password Hash
    API->>Database: Revoke Reset Token
    API->>Database: Revoke All Sessions
    API->>App: Success Response
    App->>User: Redirect to Login
```

**Reset Token Security**:
- Random 256-bit cryptographic token
- One-time use (revoked after successful reset)
- 1-hour expiry
- Invalidated on successful login
- Cannot reuse previous 5 passwords

#### Account Unlock Options

**Self-Service**:
- Wait for automatic unlock (30 minutes)
- Password reset flow (immediate unlock)
- Security question verification via app

**Assisted Service**:
- Contact customer support via phone
- Verify identity through KYC data
- Support agent manually unlocks account
- Additional security measures for high-risk accounts

## API Contract

### Authentication Endpoints

#### POST /api/v1/auth/register
**Purpose**: Initiate user registration

**Request**:
```
{
  phone: string (E.164 format)
  email: string
  password: string
  first_name: string
  last_name: string
  date_of_birth: string (ISO 8601)
  referral_code: string (optional)
}
```

**Response (201 Created)**:
```
{
  user_id: string (UUID)
  status: "pending_verification"
  message: "OTP sent to phone"
}
```

**Validations**:
- Phone must be unique and valid Nigerian number
- Email must be unique and valid format
- Password meets complexity requirements
- Age must be 18+ based on date_of_birth

#### POST /api/v1/auth/verify-phone
**Purpose**: Verify phone number with OTP

**Request**:
```
{
  user_id: string (UUID)
  otp: string (6 digits)
}
```

**Response (200 OK)**:
```
{
  verified: boolean
  next_step: "verify_email"
}
```

**Error Scenarios**:
- Invalid OTP: 400 with retry count
- Expired OTP: 400 with resend option
- Max attempts exceeded: 429 with lockout duration

#### POST /api/v1/auth/verify-email
**Purpose**: Send email verification link

**Request**:
```
{
  user_id: string (UUID)
}
```

**Response (200 OK)**:
```
{
  message: "Verification email sent"
  expires_in: 86400 (seconds)
}
```

#### POST /api/v1/auth/validate-bvn
**Purpose**: Validate BVN via NIBSS

**Request**:
```
{
  user_id: string (UUID)
  bvn: string (11 digits)
}
```

**Response (200 OK)**:
```
{
  validated: boolean
  bvn_name: string
  bvn_phone: string
  bvn_dob: string
  match_score: number (0-100)
}
```

**Integration**:
- Calls NIBSS BVN verification API
- Validates BVN format and checksum
- Returns demographic data for matching
- Stores BVN hash (not plaintext)

#### POST /api/v1/auth/login
**Purpose**: Authenticate user and create session

**Request**:
```
{
  identifier: string (email or phone)
  password: string
  device_info: {
    device_id: string
    os: string
    app_version: string
    model: string
  }
}
```

**Response (200 OK)**:
```
{
  access_token: string (JWT)
  refresh_token: string
  expires_in: 900 (seconds)
  user: {
    id: string
    email: string
    phone: string
    full_name: string
    account_status: string
  }
}
```

**Error Scenarios**:
- Invalid credentials: 401 Unauthorized
- Account locked: 403 Forbidden with unlock_at timestamp
- Account suspended: 403 Forbidden with reason

#### POST /api/v1/auth/refresh-token
**Purpose**: Obtain new access token using refresh token

**Request**:
```
{
  refresh_token: string
}
```

**Response (200 OK)**:
```
{
  access_token: string (new JWT)
  refresh_token: string (new refresh token)
  expires_in: 900
}
```

**Token Rotation**:
- Old refresh token immediately revoked
- New refresh token issued with extended expiry
- Detect and prevent token replay attacks

#### POST /api/v1/auth/logout
**Purpose**: Terminate session and revoke tokens

**Request**:
```
{
  session_id: string
  revoke_all_sessions: boolean (optional)
}
```

**Response (200 OK)**:
```
{
  message: "Logged out successfully"
}
```

**Cleanup Actions**:
- Revoke refresh token from database
- Remove session from Redis cache
- Clear device binding if requested
- Log logout event for audit

#### POST /api/v1/auth/forgot-password
**Purpose**: Initiate password reset

**Request**:
```
{
  identifier: string (email or phone)
}
```

**Response (200 OK)**:
```
{
  message: "Reset instructions sent"
  delivery_method: "email" | "sms"
}
```

**Security Notes**:
- Always return success to prevent email enumeration
- Generate time-limited reset token
- Send different messages for email vs SMS

#### POST /api/v1/auth/reset-password
**Purpose**: Complete password reset

**Request**:
```
{
  reset_token: string
  new_password: string
}
```

**Response (200 OK)**:
```
{
  message: "Password reset successful"
}
```

**Validations**:
- Token must be valid and not expired
- Password must meet complexity requirements
- Cannot reuse previous 5 passwords
- Revoke all active sessions after reset

#### GET /api/v1/auth/session-status
**Purpose**: Check current session validity

**Request Headers**:
```
Authorization: Bearer <access_token>
```

**Response (200 OK)**:
```
{
  active: boolean
  expires_in: number (seconds)
  last_activity: string (ISO 8601)
  device_info: object
}
```

**Use Cases**:
- Check if token refresh needed
- Display session timeout warning
- Verify session before sensitive operations

## Data Models

### Users Table

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique user identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email address |
| phone | VARCHAR(20) | UNIQUE, NOT NULL | Phone number in E.164 format |
| password_hash | VARCHAR(255) | NOT NULL | Bcrypt/Argon2 password hash |
| bvn_hash | VARCHAR(64) | UNIQUE | SHA-256 hash of BVN |
| first_name | VARCHAR(100) | NOT NULL | User's first name |
| last_name | VARCHAR(100) | NOT NULL | User's last name |
| date_of_birth | DATE | | Date of birth for age verification |
| is_email_verified | BOOLEAN | DEFAULT FALSE | Email verification status |
| is_phone_verified | BOOLEAN | DEFAULT FALSE | Phone verification status |
| is_bvn_verified | BOOLEAN | DEFAULT FALSE | BVN verification status |
| account_status | VARCHAR(20) | DEFAULT 'pending' | active, pending, locked, suspended |
| failed_login_attempts | INT | DEFAULT 0 | Counter for failed logins |
| last_login_at | TIMESTAMP | | Last successful login time |
| locked_until | TIMESTAMP | | Account unlock time (NULL if not locked) |
| created_at | TIMESTAMP | DEFAULT NOW() | Account creation time |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last modification time |

**Indexes**:
- Unique index on email
- Unique index on phone
- Index on account_status for filtering
- Index on created_at for analytics

### User Sessions Table

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY | Session identifier |
| user_id | UUID | REFERENCES users(id) ON DELETE CASCADE | Associated user |
| access_token_hash | VARCHAR(64) | NOT NULL | SHA-256 hash of access token |
| refresh_token | TEXT | NOT NULL, UNIQUE | Full refresh token (encrypted) |
| device_id | VARCHAR(255) | | Device fingerprint |
| device_info | JSONB | | Device metadata |
| ip_address | VARCHAR(45) | | IPv4 or IPv6 address |
| last_activity_at | TIMESTAMP | DEFAULT NOW() | Last API call timestamp |
| expires_at | TIMESTAMP | NOT NULL | Absolute session expiry |
| created_at | TIMESTAMP | DEFAULT NOW() | Session creation time |

**Indexes**:
- Index on user_id for user session lookup
- Unique index on refresh_token
- Index on expires_at for cleanup jobs
- Composite index on (user_id, created_at) for recent sessions

### User Security Table

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY | Record identifier |
| user_id | UUID | REFERENCES users(id) ON DELETE CASCADE, UNIQUE | One-to-one with users |
| transaction_pin_hash | VARCHAR(255) | | Hashed 4-6 digit PIN |
| biometric_enabled | BOOLEAN | DEFAULT FALSE | Biometric auth flag |
| security_questions | JSONB | | Array of {question_id, answer_hash} |
| two_factor_enabled | BOOLEAN | DEFAULT FALSE | 2FA enablement status |
| two_factor_secret | VARCHAR(255) | | TOTP secret (encrypted) |
| created_at | TIMESTAMP | DEFAULT NOW() | Record creation |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update |

**Security Questions JSONB Structure**:
```
[
  {
    question_id: integer,
    question_text: string,
    answer_hash: string
  }
]
```

### Verification Attempts Table

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY | Attempt identifier |
| user_id | UUID | REFERENCES users(id) | Associated user |
| verification_type | VARCHAR(20) | NOT NULL | phone_otp, email_otp, bvn |
| attempt_count | INT | DEFAULT 1 | Number of attempts |
| last_attempt_at | TIMESTAMP | DEFAULT NOW() | Last attempt time |
| locked_until | TIMESTAMP | | Lockout expiry time |
| created_at | TIMESTAMP | DEFAULT NOW() | First attempt time |

**Purpose**: Rate limiting and lockout enforcement

**Indexes**:
- Composite index on (user_id, verification_type)
- Index on locked_until for cleanup

### Password Reset Tokens Table

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY | Token identifier |
| user_id | UUID | REFERENCES users(id) | Associated user |
| token_hash | VARCHAR(64) | NOT NULL, UNIQUE | SHA-256 hash of reset token |
| expires_at | TIMESTAMP | NOT NULL | Token expiry (1 hour) |
| used_at | TIMESTAMP | | Timestamp when token was used |
| created_at | TIMESTAMP | DEFAULT NOW() | Token creation time |

**Cleanup Strategy**: Delete expired and used tokens older than 24 hours

## Security Considerations

### Encryption Standards

| Data Type | At Rest | In Transit | Key Management |
|-----------|---------|------------|----------------|
| Passwords | Bcrypt (cost 12) or Argon2 | N/A | N/A (one-way hash) |
| BVN | SHA-256 hash | TLS 1.3 | N/A (one-way hash) |
| JWT Tokens | N/A | TLS 1.3 | RSA-2048 key pair, rotated annually |
| Refresh Tokens | AES-256-GCM | TLS 1.3 | Key stored in HSM or AWS KMS |
| Session Data | Redis with encryption | TLS 1.3 | Redis AUTH password |
| API Communications | N/A | TLS 1.3 with certificate pinning | Let's Encrypt or commercial CA |

### Certificate Pinning

**Purpose**: Prevent man-in-the-middle attacks by validating server certificate

**Implementation Strategy**:
- Embed expected certificate public key hash in mobile app
- Validate server certificate against pinned hash on each HTTPS request
- Use backup pins for certificate rotation
- Implement pin update mechanism via app update

**Pin Rotation Process**:
- Add new certificate pin to app in advance
- Support both old and new pins during transition
- Remove old pin after all users updated
- Monitor pinning failures for security incidents

### Input Validation

**Client-Side Validation** (UX optimization):
- Immediate feedback on form fields
- Format validation (email, phone, password)
- Prevent submission of invalid data
- Never trust client-side validation alone

**Server-Side Validation** (Security critical):
- Whitelist approach: Define allowed characters and patterns
- Reject any input not matching expected format
- Sanitize inputs to prevent injection attacks
- Validate data types and ranges
- Check business logic constraints

**Validation Rules by Field**:

| Field | Validation | Sanitization |
|-------|------------|--------------|
| Email | RFC 5322 format, MX record check | Lowercase, trim |
| Phone | E.164 format, Nigerian country code | Remove spaces, hyphens |
| Password | Length, complexity, not pwned | None (hash immediately) |
| BVN | Exactly 11 digits, checksum | Remove spaces |
| OTP | Exactly 6 digits | Trim |
| Name | 2-100 characters, letters only | Trim, title case |

### Rate Limiting Strategy

**Purpose**: Prevent brute force, DDoS, and resource exhaustion attacks

**Rate Limit Tiers**:

| Endpoint | Limit | Window | Action on Exceed |
|----------|-------|--------|------------------|
| POST /auth/register | 3 requests | Per phone per hour | 429 error, retry after 1 hour |
| POST /auth/login | 5 requests | Per IP per 15 min | 429 error, CAPTCHA challenge |
| POST /auth/verify-phone | 3 requests | Per user per hour | 429 error, SMS cooldown |
| POST /auth/refresh-token | 10 requests | Per user per minute | 429 error, possible attack |
| POST /auth/forgot-password | 3 requests | Per email per hour | 429 error (silent for privacy) |
| GET /auth/session-status | 60 requests | Per user per minute | 429 error |

**Implementation**:
- Use Redis with sliding window algorithm
- Track by IP address, user ID, or phone number
- Return 429 Too Many Requests with Retry-After header
- Log excessive rate limit violations for analysis

### Audit Logging

**Events to Log**:

| Event | Priority | Data Captured |
|-------|----------|---------------|
| User registration | INFO | user_id, phone, email, timestamp, IP |
| Successful login | INFO | user_id, device_id, IP, timestamp |
| Failed login | WARNING | identifier, IP, device_info, reason |
| Account lockout | CRITICAL | user_id, reason, IP, timestamp |
| Password reset initiated | WARNING | user_id, delivery_method, IP |
| Password changed | WARNING | user_id, IP, timestamp |
| BVN verification | INFO | user_id, verification_result, timestamp |
| Session created | INFO | session_id, user_id, device_id |
| Session expired | INFO | session_id, reason, last_activity |
| Token refreshed | INFO | user_id, old_token_id, new_token_id |

**Log Storage Strategy**:
- Structured logging in JSON format
- Separate sensitive logs (PII) with encryption
- Retention: 90 days for INFO, 1 year for WARNING/CRITICAL
- Integration with SIEM for real-time monitoring
- Compliance with NDPR for data protection

### Compliance Requirements

#### CBN Guidelines
- Mandatory BVN verification for all accounts
- Transaction PIN required for sensitive operations
- Maximum failed login attempts enforcement
- Secure password storage and transmission
- Regular security audits and penetration testing

#### NDPR (Nigeria Data Protection Regulation)
- User consent for data collection and processing
- Right to data access, correction, and deletion
- Data minimization principle
- Breach notification within 72 hours
- Privacy policy and terms of service

#### PCI-DSS (Future Card Integration)
- Never store CVV, full PAN, or PIN
- Tokenize card data for storage
- Encrypt cardholder data at rest and in transit
- Implement strong access controls
- Maintain vulnerability management program

## Error Handling Strategy

### Error Response Format

All authentication errors follow consistent structure:

```
{
  error: {
    code: string (machine-readable)
    message: string (human-readable)
    details: object (optional context)
    timestamp: string (ISO 8601)
    request_id: string (for tracking)
  }
}
```

### Error Codes

| Code | HTTP Status | Scenario | User Message |
|------|-------------|----------|--------------|
| AUTH_INVALID_CREDENTIALS | 401 | Wrong email/password | Invalid email or password |
| AUTH_ACCOUNT_LOCKED | 403 | Account locked due to failed attempts | Account temporarily locked. Try again later |
| AUTH_ACCOUNT_SUSPENDED | 403 | Account suspended by admin | Account suspended. Contact support |
| AUTH_TOKEN_EXPIRED | 401 | Access token expired | Session expired. Please login again |
| AUTH_TOKEN_INVALID | 401 | Malformed or tampered token | Invalid authentication token |
| AUTH_OTP_INVALID | 400 | Wrong OTP entered | Invalid verification code |
| AUTH_OTP_EXPIRED | 400 | OTP exceeded 5-min window | Verification code expired. Request new one |
| AUTH_RATE_LIMIT_EXCEEDED | 429 | Too many requests | Too many attempts. Try again later |
| AUTH_BVN_ALREADY_USED | 409 | BVN linked to another account | BVN already registered |
| AUTH_PHONE_ALREADY_USED | 409 | Phone linked to another account | Phone number already registered |
| AUTH_EMAIL_ALREADY_USED | 409 | Email linked to another account | Email already registered |
| AUTH_WEAK_PASSWORD | 400 | Password doesn't meet requirements | Password too weak. Use stronger password |
| AUTH_SESSION_NOT_FOUND | 404 | Session doesn't exist | Session not found |
| AUTH_DEVICE_NOT_RECOGNIZED | 403 | Login from unrecognized device | New device detected. Verify your identity |

### Error Handling Best Practices

**Security-First Approach**:
- Never reveal whether email/phone exists (prevent enumeration)
- Use generic messages for authentication failures
- Log detailed errors server-side, return generic to client
- Don't expose stack traces or internal errors

**User Experience**:
- Provide actionable error messages
- Suggest next steps (e.g., "Click Forgot Password")
- Show progress and remaining attempts
- Offer help/support links for persistent issues

## Performance Considerations

### Response Time Targets

| Operation | Target | Acceptable | Mitigation Strategy |
|-----------|--------|------------|---------------------|
| Login (password) | < 500ms | < 1s | Cache user lookup, optimize hash comparison |
| Login (biometric) | < 200ms | < 500ms | Local verification, minimal API calls |
| Registration | < 1s | < 2s | Async BVN verification, queue OTP sending |
| Token refresh | < 100ms | < 300ms | Redis session cache, fast token generation |
| OTP delivery | < 5s | < 10s | Queue-based SMS sending, retry logic |
| BVN validation | < 3s | < 5s | NIBSS API optimization, caching results |

### Caching Strategy

**Session Cache** (Redis):
- Store active sessions with TTL matching expiry
- Cache user profile data for 15 minutes
- Invalidate on password change or logout
- Key pattern: `session:{session_id}`

**User Lookup Cache**:
- Cache user by email/phone for 5 minutes
- Reduce database queries on failed logins
- Invalidate on user updates
- Key pattern: `user:{email}` or `user:{phone}`

**BVN Verification Cache**:
- Cache successful BVN verifications for 24 hours
- Reduce NIBSS API calls for retry scenarios
- Never cache failures (always reverify)
- Key pattern: `bvn:{bvn_hash}`

### Database Optimization

**Indexing Strategy**:
- Create indexes on all foreign keys
- Composite indexes for common query patterns
- Partial indexes for filtered queries (e.g., active users only)

**Query Optimization**:
- Use prepared statements to prevent SQL injection
- Limit result sets with pagination
- Avoid N+1 queries with eager loading
- Monitor slow queries and optimize

**Connection Pooling**:
- Maintain pool of reusable database connections
- Configure pool size based on concurrent users
- Set connection timeout and retry logic
- Monitor pool exhaustion

## Integration Points

### NIBSS BVN Verification

**Integration Type**: REST API over HTTPS

**Authentication**: API key + client certificate

**Request Flow**:
1. Collect BVN from user during registration
2. Call NIBSS API with BVN and user consent
3. Receive demographic data (name, DOB, phone)
4. Compare with user-provided data
5. Calculate match score and decide verification outcome

**API Endpoint**: (Provided by NIBSS)

**Request**:
```
{
  bvn: string (11 digits)
  consent: boolean
}
```

**Response**:
```
{
  status: "success" | "failed"
  data: {
    first_name: string
    last_name: string
    middle_name: string
    date_of_birth: string
    phone_number: string
    gender: string
    nationality: string
    watch_listed: boolean
  }
}
```

**Error Handling**:
- Timeout: Retry up to 3 times with exponential backoff
- Invalid BVN: Return user-friendly error
- NIBSS downtime: Queue verification for later processing
- Rate limit: Implement request queuing

### SMS Gateway Integration

**Integration Type**: REST API or SMPP

**Providers**: Twilio, Africa's Talking, Termii

**Use Cases**:
- OTP delivery for phone verification
- Login alerts
- Password reset codes
- Transaction notifications

**Request Flow**:
1. Generate 6-digit OTP with 5-minute expiry
2. Store OTP hash in database or Redis
3. Call SMS gateway API with phone and message
4. Receive delivery status via webhook
5. Retry failed deliveries up to 3 times

**Message Templates**:
- Phone Verification: "Your Platinum MFB verification code is {otp}. Valid for 5 minutes."
- Login Alert: "New login detected on your account from {device} at {time}."
- Password Reset: "Your password reset code is {code}. Do not share this code."

**Cost Optimization**:
- Use local SMS routes for Nigerian numbers
- Implement message queuing to batch requests
- Monitor delivery rates and switch providers if needed
- Fallback to voice OTP for delivery failures

### Email Service Integration

**Integration Type**: SMTP or API (SendGrid, AWS SES, Mailgun)

**Use Cases**:
- Email verification links
- Password reset links
- Account status notifications
- Security alerts
- Marketing communications (with consent)

**Email Templates**:
- Verification email with clickable link
- Password reset with secure token
- Welcome email after successful registration
- Account lockout notification

**Deliverability Best Practices**:
- Use authenticated domain (SPF, DKIM, DMARC)
- Maintain sender reputation
- Implement unsubscribe mechanism
- Monitor bounce and spam rates
- Use transactional email service for critical messages

## Mobile App Considerations

### Secure Storage

**iOS Implementation**:
- Use Keychain Services for tokens and credentials
- Set accessibility level: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
- Enable biometric protection for sensitive items
- Never use UserDefaults for sensitive data

**Android Implementation**:
- Use Android Keystore System for cryptographic keys
- Encrypt SharedPreferences with EncryptedSharedPreferences
- Set hardware-backed keystore requirement
- Use BiometricPrompt API for biometric auth

**React Native**:
- Use react-native-keychain for cross-platform secure storage
- Store access and refresh tokens in keychain
- Clear keychain on logout
- Implement token encryption for additional security

### Biometric Authentication

**Implementation Flow**:
1. Check device biometric capability on app launch
2. Prompt user to enable biometric during registration
3. Store biometric enablement flag (no biometric data stored)
4. On subsequent logins, show biometric prompt if enabled
5. Retrieve encrypted credentials from keychain on success
6. Fallback to password if biometric fails 3 times

**Platform APIs**:
- iOS: LocalAuthentication framework (LAContext)
- Android: BiometricPrompt API (androidx.biometric)
- React Native: react-native-biometrics library

**Security Measures**:
- Biometric tied to device hardware (not transferable)
- Require device passcode as fallback
- Re-prompt for biometric after OS biometric changes
- Disable biometric after 3 consecutive failures

### Network Security

**HTTPS Enforcement**:
- All API calls must use HTTPS (TLS 1.3)
- Reject HTTP connections
- Implement certificate pinning
- Validate SSL certificates

**Certificate Pinning**:
- Pin to public key hash (more flexible than cert pinning)
- Include backup pins for rotation
- Handle pinning failures gracefully
- Update pins via app updates

**Request Signing**:
- Sign sensitive requests with HMAC
- Include timestamp to prevent replay attacks
- Validate signature on server
- Reject requests with tampered signatures

### Offline Handling

**Scenarios**:
- No network during login attempt
- Network loss during token refresh
- Poor connectivity causing timeouts

**Strategies**:
- Detect network status before API calls
- Show user-friendly offline messages
- Queue requests for retry when online
- Cache last successful session for limited offline access
- Implement exponential backoff for retries

## Testing Strategy

### Unit Testing

**Coverage Targets**: ≥ 80% code coverage

**Test Scenarios**:
- Password validation logic
- Token generation and validation
- OTP generation and verification
- Session expiry calculations
- Risk scoring algorithm
- Input sanitization functions

**Frameworks**:
- Node.js: Jest, Mocha
- Python: pytest
- React Native: Jest with React Testing Library

### Integration Testing

**Test Scenarios**:
- Complete registration flow
- Login with various authentication methods
- Token refresh workflow
- Password reset end-to-end
- Session timeout and renewal
- Failed login lockout mechanism

**Tools**:
- Postman/Newman for API testing
- Supertest for Express.js
- Integration test suite in CI/CD pipeline

### Security Testing

**Penetration Testing**:
- Annual third-party security audit
- Automated vulnerability scanning (OWASP ZAP, Burp Suite)
- Credential stuffing attack simulation
- Token tampering attempts
- SQL injection testing
- XSS vulnerability checks

**Compliance Testing**:
- PCI-DSS assessment (when adding card features)
- NDPR compliance audit
- CBN guideline verification

### Performance Testing

**Load Testing Scenarios**:
- 1000 concurrent login requests
- Token refresh under high load
- Session creation rate
- Database query performance under load

**Tools**:
- Apache JMeter
- k6
- Gatling

**Metrics**:
- Response time percentiles (p50, p95, p99)
- Throughput (requests per second)
- Error rate under load
- Resource utilization (CPU, memory, database connections)

## Deployment Strategy

### Environment Configuration

| Environment | Purpose | Configuration |
|-------------|---------|---------------|
| Development | Local development and testing | Relaxed security, mock external services |
| Staging | Pre-production testing | Production-like config, test NIBSS sandbox |
| Production | Live customer traffic | Full security, real NIBSS/SMS integration |

### Secrets Management

**Never commit secrets to version control**

**Secret Types**:
- Database credentials
- JWT signing keys
- API keys (NIBSS, SMS gateway, email service)
- Encryption keys
- OAuth client secrets

**Storage Solutions**:
- AWS Secrets Manager / Azure Key Vault for cloud
- HashiCorp Vault for on-premise
- Environment variables injected at runtime
- Encrypted configuration files with access control

### Monitoring and Alerting

**Metrics to Monitor**:
- Login success/failure rates
- Token refresh success rate
- Session creation rate
- Failed login attempt spikes
- API response times
- Database connection pool utilization
- Error rates by endpoint

**Alerting Thresholds**:
- Failed login rate > 20% (possible attack)
- Token refresh failures > 5% (token issue)
- API response time > 2s (performance degradation)
- Database connection pool > 80% (scale up needed)
- 5xx error rate > 1% (application errors)

**Tools**:
- DataDog / New Relic for APM
- Sentry for error tracking
- CloudWatch / Azure Monitor for infrastructure
- Custom dashboards for business metrics

### Disaster Recovery

**Backup Strategy**:
- Database: Daily full backup, hourly incremental
- Retention: 30 days for production
- Encrypted backups in separate region
- Regular restore testing (monthly)

**Incident Response**:
- Security breach: Revoke all tokens, force password resets
- Database failure: Failover to replica, restore from backup
- NIBSS downtime: Queue verifications, notify users
- Token signing key compromise: Rotate keys, invalidate tokens

## Future Enhancements

### Phase 2 Features

**Advanced Biometric**:
- Behavioral biometrics (typing patterns, device usage)
- Continuous authentication during session
- Risk-based re-authentication

**Enhanced Security**:
- FIDO2/WebAuthn passwordless authentication
- Hardware security key support
- Decentralized identity verification

**User Experience**:
- Social login integration (Google, Apple)
- Magic link authentication (email-only)
- Progressive profiling (gradual KYC completion)

**Analytics**:
- User behavior analytics
- Fraud detection with machine learning
- Predictive account security scoring

### Scalability Roadmap

**Current Scale**: Support 10,000 daily active users

**6-Month Target**: 50,000 DAU
- Implement database read replicas
- Add Redis cluster for session management
- Introduce API rate limiting per user tier

**12-Month Target**: 200,000 DAU
- Microservices architecture (separate auth service)
- Horizontal scaling with load balancing
- Multi-region deployment for redundancy
- CDN for static assets and API gateway

**24-Month Target**: 1,000,000 DAU
- Distributed session management
- Event-driven architecture for async processing
- Advanced caching strategies (CDN, edge caching)
- Database sharding by user segments

## Appendices

### Password Complexity Requirements

**Minimum Requirements**:
- Length: 8-128 characters
- At least 1 uppercase letter (A-Z)
- At least 1 lowercase letter (a-z)
- At least 1 digit (0-9)
- At least 1 special character (!@#$%^&*()_+-=[]{}|;:,.<>?)

**Prohibited**:
- Common passwords (check against Have I Been Pwned database)
- Sequential characters (123456, abcdef)
- Repeated characters (aaaaaa, 111111)
- User's personal information (name, email, phone)

**Strength Indicator**:
- Weak: Meets minimum only
- Medium: 10+ characters with character variety
- Strong: 12+ characters with high entropy
- Very Strong: 16+ characters, passphrase style

### OTP Generation Algorithm

**Specifications**:
- Length: 6 digits
- Character set: 0-9
- Expiry: 5 minutes (300 seconds)
- Retry limit: 3 attempts
- Cooldown: 1 minute between OTP requests

**Generation Method**:
- Use cryptographically secure random number generator
- Avoid sequential or predictable patterns
- Store hash (not plaintext) in database/Redis
- Associate with user ID and timestamp
- Invalidate on successful verification or expiry

**Example** (pseudocode):
```
otp = generate_random_digits(6)
otp_hash = sha256(otp + user_id + salt)
store_in_redis(key=user_id, value=otp_hash, ttl=300)
send_via_sms(phone, otp)
```

### Device Fingerprint Components

**Collected Data Points**:
- Device model and manufacturer
- Operating system and version
- App version
- Screen resolution and density
- Timezone
- Language settings
- Device ID (Android ID, iOS IDFV)
- IP address (dynamically changes)
- Network type (WiFi, cellular)

**Fingerprint Generation**:
- Combine all data points into JSON
- Generate SHA-256 hash of JSON string
- Store hash as device_id
- Re-compute on each login for comparison

**Privacy Considerations**:
- No personally identifiable information in fingerprint
- User can view and revoke trusted devices
- Comply with NDPR for data minimization
- Allow users to opt-out (reduces security)

### Session Token Claims

**Access Token (JWT) Claims**:
```
{
  iss: "platinum-mfb-api",
  sub: user_id (UUID),
  aud: "platinum-mfb-app",
  exp: expiration_timestamp (15 min from iat),
  iat: issued_at_timestamp,
  jti: unique_token_id,
  user: {
    email: user_email,
    phone: user_phone,
    roles: [array of roles],
    account_status: "active"
  },
  device: {
    device_id: fingerprint_hash,
    os: "iOS 17.0"
  },
  session_id: session_uuid
}
```

**Refresh Token Structure**:
- Format: Random 256-bit hex string
- Not a JWT (opaque token)
- Stored in database with association to user and device
- Single-use (revoked after refresh)
- Longer expiry (7 days)

### Risk Scoring Matrix

**Scoring Factors**:

| Factor | Low Risk (0-20) | Medium Risk (21-60) | High Risk (61-100) |
|--------|-----------------|---------------------|-------------------|
| Device Recognition | Known device | New but similar device | Completely unknown |
| Location | Usual location | Same country | Different country |
| Time of Day | Typical login hours | Unusual but possible | Highly unusual |
| Login Velocity | Normal pattern | Slightly elevated | Multiple logins/minute |
| IP Reputation | Clean IP | Proxy/VPN | Known malicious IP |
| Failed Attempts | 0 recent failures | 1-2 failures | 3+ failures |
| Account Age | > 90 days | 30-90 days | < 30 days |
| Travel Impossible | No | Maybe | Yes (location jump) |

**Risk Actions**:
- 0-30: Normal login flow
- 31-60: Require OTP verification
- 61-80: Require OTP + security question
- 81-100: Block login, manual review required

### Compliance Checklist

**CBN Guidelines**:
- [x] BVN verification mandatory
- [x] Secure password storage (hashing)
- [x] Transaction PIN requirement (future)
- [x] Failed login attempt limits
- [x] Session timeout enforcement
- [x] Audit logging of security events

**NDPR Requirements**:
- [x] User consent for data collection
- [x] Privacy policy disclosure
- [x] Data minimization principle
- [x] Secure data storage and transmission
- [x] Right to data access (API endpoint needed)
- [x] Right to data deletion (account closure flow)
- [ ] Breach notification procedure (to be documented)
- [ ] Data Protection Officer designation

**PCI-DSS** (for future card features):
- [x] No storage of sensitive authentication data
- [x] Encryption of data in transit (TLS 1.3)
- [x] Encryption of data at rest (AES-256)
- [x] Strong access control measures
- [x] Regular security testing
- [ ] Card tokenization (when implemented)
- [ ] Cardholder data environment isolation

### Glossary

**BVN (Bank Verification Number)**: A unique 11-digit identification number assigned to bank customers in Nigeria by the Central Bank of Nigeria (CBN) through NIBSS.

**JWT (JSON Web Token)**: A compact, URL-safe token format for transmitting claims between parties, commonly used for authentication.

**OTP (One-Time Password)**: A temporary code valid for a single login session or transaction, typically sent via SMS or email.

**MFA (Multi-Factor Authentication)**: Security system requiring multiple methods of authentication from independent categories of credentials.

**TLS (Transport Layer Security)**: Cryptographic protocol providing secure communication over a computer network.

**HSM (Hardware Security Module)**: Physical computing device that safeguards and manages cryptographic keys.

**NDPR (Nigeria Data Protection Regulation)**: Nigeria's data protection law governing the processing of personal data.

**PCI-DSS (Payment Card Industry Data Security Standard)**: Security standards for organizations handling credit card information.

**Session Hijacking**: Attack where an attacker takes over a valid user session by stealing or predicting session tokens.

**Certificate Pinning**: Security technique that associates a host with its expected X509 certificate or public key.

**Refresh Token Rotation**: Security practice of issuing a new refresh token each time the old one is used, invalidating the old token.

**Rate Limiting**: Controlling the rate of requests a user can make to an API within a specified time window.

**TOTP (Time-based One-Time Password)**: Algorithm that generates one-time passwords using the current time as a source of uniqueness.