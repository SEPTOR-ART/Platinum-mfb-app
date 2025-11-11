# Platinum Microfinance Bank - Mobile Banking Application

A comprehensive, secure mobile banking application for Platinum Microfinance Bank with full support for customer banking, ATM card management, and POS agent banking operations.

## Features

### Core Modules

1. **User Authentication & Authorization**
   - Phone number verification with OTP
   - Email verification
   - BVN validation via NIBSS API
   - Password creation with complexity requirements
   - Biometric setup (fingerprint/face ID)
   - JWT token generation with refresh tokens
   - Session management with automatic logout
   - PIN-based authentication

2. **Account Opening (KYC)**
   - Personal information collection
   - Document upload & verification
   - Compliance checks (AML, PEP, Sanctions)
   - Account creation via BankOne CBA integration

3. **Funds Transfer**
   - Intra-bank transfers (within Platinum MFB)
   - Inter-bank transfers (NIBSS NIP integration)
   - Beneficiary management
   - Scheduled and recurring transfers

4. **Bill Payments**
   - Airtime & data purchase (Interswitch integration)
   - Utility bill payments (electricity, water, etc.)
   - Cable TV & internet subscriptions
   - Other services (school fees, insurance, etc.)

5. **ATM Card Management**
   - Card request and issuance
   - Card activation/deactivation
   - Card blocking/unblocking
   - PIN management
   - Card-less withdrawal

6. **Investment Products**
   - Fixed deposits
   - Treasury bills
   - Mutual funds
   - Corporate bonds

7. **Loan Services**
   - Personal loans
   - Business loans
   - Salary loans
   - Emergency loans

8. **Account Management**
   - Account summary and details
   - Transaction history
   - Balance inquiries
   - Statement generation

9. **Security Features**
   - Biometric authentication (fingerprint, face ID)
   - PIN protection
   - App lock functionality
   - Session timeout
   - Encryption for data in transit and at rest

10. **Self-Service Options**
    - Branch locator
    - Rate calculator
    - FAQ section
    - Report issues
    - Contact support

## Technology Stack

### Mobile App
- **Platform**: React Native (iOS & Android)
- **Language**: JavaScript/TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **UI Framework**: React Native Paper
- **Secure Storage**: react-native-keychain
- **Biometrics**: react-native-biometrics
- **Camera**: react-native-image-picker, react-native-image-resizer

### Backend
- **Framework**: Node.js with Express.js
- **Database**: PostgreSQL (primary), Redis (caching)
- **ORM**: Prisma
- **Authentication**: JWT with refresh tokens
- **API Documentation**: Swagger/OpenAPI
- **Message Queue**: Redis

### Infrastructure
- **Cloud Provider**: Docker
- **Container**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions
- **Monitoring**: Winston logging

### Security
- **Encryption**: TLS 1.3, AES-256
- **Authentication**: OAuth 2.0, JWT, MFA
- **Compliance**: PCI-DSS, NDPR, CBN Guidelines

## Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL client
- Redis client

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd platinum-mfb-app
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

3. Install mobile app dependencies:
   ```bash
   cd mobile-app
   npm install
   cd ..
   ```

## Running the Application

### Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database
- Redis cache
- Backend API server
- Mobile app development server

### Running Services Individually

1. **Backend**:
   ```bash
   cd backend
   npm start
   ```

2. **Mobile App**:
   ```bash
   cd mobile-app
   npm start
   ```

## Environment Variables

Copy the `.env.example` file to `.env` and update the values:

```bash
cp backend/.env.example backend/.env
```

## API Documentation

Once the backend is running, you can access the API documentation at:
```
http://localhost:3000/api-docs
```

## Project Structure

```
platinum-mfb-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── mobile-app/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── utils/
│   │   ├── navigation/
│   │   ├── assets/
│   │   ├── config/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── contexts/
│   │   ├── store/
│   │   └── App.js
│   ├── Dockerfile
│   ├── package.json
│   └── index.js
├── docker-compose.yml
└── README.md
```

## Mobile App Screens

The mobile app includes the following screens:

- **Authentication**: Login, Registration, PIN Setup, Biometric Auth
- **Dashboard**: Account overview, quick actions
- **Account Management**: Account summary, transaction history
- **Transfers**: Fund transfers between accounts
- **Bill Payments**: Utility and service payments
- **Card Management**: ATM card services
- **Investments**: Investment product information and applications
- **Loans**: Loan application and management
- **Profile**: User profile and settings
- **Security**: PIN management, biometric settings
- **Help & Support**: FAQ, contact options, branch locator

## Security Features

- Multi-factor authentication (SMS OTP, Email OTP, Biometrics)
- Password encryption using bcrypt
- JWT tokens with short expiration times
- Automatic session timeout
- End-to-end encryption for data transmission
- AES-256 encryption for data at rest
- Rate limiting to prevent abuse
- Input validation and sanitization
- SQL injection prevention
- XSS and CSRF protection
- PIN-based authentication for sensitive operations
- Biometric authentication for quick access
- App lock functionality when backgrounded

## Compliance

- CBN (Central Bank of Nigeria) guidelines compliance
- NDPR (Nigeria Data Protection Regulation) compliance
- PCI-DSS certification for payment processing
- ISO 27001 information security standards

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

Platinum Microfinance Bank - [info@platinummfb.com](mailto:info@platinummfb.com)

Project Link: [https://github.com/your-username/platinum-mfb-app](https://github.com/your-username/platinum-mfb-app)