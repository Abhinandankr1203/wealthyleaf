# 🚀 WealthyLeaf Production Backend Integration Plan

## 📋 **OVERVIEW**

To launch WealthyLeaf for real users, we need to integrate with multiple APIs and backend services. This document outlines the complete backend integration strategy for production deployment.

---

## 🔗 **REQUIRED API INTEGRATIONS**

### **1. MUTUAL FUND DATA APIs** 🏦

#### **Primary Data Providers:**
- **AMFI (Association of Mutual Funds in India)** - Official fund data
- **MFCentral** - Centralized mutual fund platform
- **BSE StAR MF** - BSE mutual fund platform
- **NSE Mutual Fund** - NSE mutual fund services

#### **Commercial Data Providers:**
- **Morningstar India** - Fund analytics and ratings
- **Value Research** - Fund research and analysis
- **Advisorkhoj** - Fund data and analytics
- **FundsIndia API** - Comprehensive fund data

#### **Integration Requirements:**
```javascript
// Fund Data API Structure
const fundDataAPI = {
  baseURL: 'https://api.mfcentral.com/v1',
  endpoints: {
    fundList: '/funds',
    fundDetails: '/funds/{schemeCode}',
    nav: '/nav/{schemeCode}',
    performance: '/performance/{schemeCode}',
    factsheet: '/factsheet/{schemeCode}'
  },
  authentication: 'API_KEY',
  rateLimit: '1000 requests/hour'
};
```

### **2. PAYMENT GATEWAY INTEGRATION** 💳

#### **Primary Payment Partners:**
- **Razorpay** - Primary payment gateway
- **PayU** - Backup payment gateway
- **Paytm** - Digital wallet integration
- **UPI** - Direct UPI integration

#### **Banking Partners:**
- **ICICI Bank** - Banking services
- **HDFC Bank** - Payment processing
- **Axis Bank** - Transaction processing

#### **Integration Code:**
```javascript
// Razorpay Integration
const razorpayConfig = {
  keyId: process.env.RAZORPAY_KEY_ID,
  keySecret: process.env.RAZORPAY_KEY_SECRET,
  webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET,
  endpoints: {
    createOrder: '/orders',
    capturePayment: '/payments/{paymentId}/capture',
    refund: '/payments/{paymentId}/refund'
  }
};
```

### **3. KYC & COMPLIANCE APIs** 🛡️

#### **KYC Service Providers:**
- **CAMS KYC** - KYC verification services
- **Karvy KYC** - Identity verification
- **Aadhaar eKYC** - Government verification
- **PAN Verification** - Income tax department

#### **Compliance Services:**
- **SEBI API** - Regulatory compliance
- **AMFI Compliance** - Fund compliance
- **FATCA/CRS** - International compliance

#### **Integration Structure:**
```javascript
// KYC API Integration
const kycAPI = {
  providers: {
    aadhaar: {
      baseURL: 'https://api.uidai.gov.in',
      endpoints: {
        otp: '/aadhaar/v2/generate/{aadhaarNumber}',
        verify: '/aadhaar/v2/verify/{aadhaarNumber}'
      }
    },
    pan: {
      baseURL: 'https://api.incometax.gov.in',
      endpoints: {
        verify: '/pan/verify/{panNumber}'
      }
    }
  }
};
```

### **4. MARKET DATA APIs** 📊

#### **Real-time Data Providers:**
- **NSE API** - Stock market data
- **BSE API** - Bombay Stock Exchange
- **MCX API** - Commodity data
- **Bloomberg API** - Global market data

#### **Financial Data Services:**
- **Alpha Vantage** - Market data
- **Yahoo Finance API** - Stock prices
- **Quandl** - Financial datasets
- **IEX Cloud** - Market data

### **5. NOTIFICATION SERVICES** 📱

#### **Communication Channels:**
- **Twilio** - SMS notifications
- **SendGrid** - Email services
- **Firebase** - Push notifications
- **WhatsApp Business API** - WhatsApp messaging

#### **Integration Example:**
```javascript
// Notification Service
const notificationService = {
  sms: {
    provider: 'Twilio',
    config: {
      accountSid: process.env.TWILIO_ACCOUNT_SID,
      authToken: process.env.TWILIO_AUTH_TOKEN,
      fromNumber: process.env.TWILIO_PHONE_NUMBER
    }
  },
  email: {
    provider: 'SendGrid',
    config: {
      apiKey: process.env.SENDGRID_API_KEY,
      fromEmail: 'noreply@wealthyleaf.com'
    }
  }
};
```

---

## 🏗️ **BACKEND ARCHITECTURE**

### **1. TECHNOLOGY STACK**

#### **Backend Framework:**
- **Node.js + Express.js** (Recommended)
- **Python + Django/FastAPI** (Alternative)
- **Java + Spring Boot** (Enterprise option)

#### **Database:**
- **PostgreSQL** - Primary database
- **Redis** - Caching and sessions
- **MongoDB** - Document storage (optional)

#### **Cloud Infrastructure:**
- **AWS** - Primary cloud provider
- **Google Cloud** - Alternative
- **Azure** - Enterprise option

### **2. MICROSERVICES ARCHITECTURE**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Service  │    │  Fund Service   │    │ Payment Service │
│                 │    │                 │    │                 │
│ - Authentication│    │ - Fund Data     │    │ - Transactions  │
│ - User Profiles │    │ - NAV Updates   │    │ - Payments      │
│ - KYC Status    │    │ - Performance   │    │ - Refunds       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│Portfolio Service│    │ Notification    │    │ Compliance      │
│                 │    │ Service         │    │ Service         │
│ - Holdings      │    │                 │    │                 │
│ - Transactions  │    │ - SMS/Email     │    │ - KYC Tracking  │
│ - Performance   │    │ - Push Notifs   │    │ - Regulatory    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **3. API GATEWAY**

```javascript
// API Gateway Configuration
const apiGateway = {
  routes: {
    '/api/v1/users/*': 'user-service',
    '/api/v1/funds/*': 'fund-service',
    '/api/v1/payments/*': 'payment-service',
    '/api/v1/portfolio/*': 'portfolio-service',
    '/api/v1/notifications/*': 'notification-service',
    '/api/v1/compliance/*': 'compliance-service'
  },
  middleware: [
    'authentication',
    'rateLimit',
    'cors',
    'logging'
  ]
};
```

---

## 🔐 **SECURITY & COMPLIANCE**

### **1. AUTHENTICATION & AUTHORIZATION**

#### **Implementation:**
- **JWT Tokens** - Stateless authentication
- **OAuth 2.0** - Third-party login
- **Multi-Factor Authentication** - Enhanced security
- **Role-Based Access Control** - Permission management

#### **Security Code:**
```javascript
// JWT Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.sendStatus(401);
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
```

### **2. DATA ENCRYPTION**

#### **Encryption Standards:**
- **AES-256** - Data at rest
- **TLS 1.3** - Data in transit
- **RSA-2048** - Key exchange
- **PBKDF2** - Password hashing

### **3. REGULATORY COMPLIANCE**

#### **Compliance Requirements:**
- **SEBI Guidelines** - Investment advisor regulations
- **RBI Guidelines** - Payment regulations
- **IT Act 2000** - Data protection
- **GDPR** - International data protection

---

## 📊 **DATABASE DESIGN**

### **1. CORE TABLES**

```sql
-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('investor', 'broker', 'admin') NOT NULL,
    kyc_status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Funds Table
CREATE TABLE funds (
    id UUID PRIMARY KEY,
    scheme_code VARCHAR(50) UNIQUE NOT NULL,
    fund_name VARCHAR(255) NOT NULL,
    amc_name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    nav DECIMAL(10,4) NOT NULL,
    aum BIGINT NOT NULL,
    expense_ratio DECIMAL(5,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolios Table
CREATE TABLE portfolios (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    fund_id UUID REFERENCES funds(id),
    units DECIMAL(15,4) NOT NULL,
    avg_nav DECIMAL(10,4) NOT NULL,
    investment_amount DECIMAL(15,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    fund_id UUID REFERENCES funds(id),
    transaction_type ENUM('buy', 'sell', 'sip') NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    units DECIMAL(15,4),
    nav DECIMAL(10,4) NOT NULL,
    status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
    payment_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **2. INDEXING STRATEGY**

```sql
-- Performance Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_funds_scheme_code ON funds(scheme_code);
CREATE INDEX idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_created_at ON transactions(created_at);
```

---

## 🔄 **API INTEGRATION IMPLEMENTATION**

### **1. FUND DATA SERVICE**

<function_calls>
<invoke name="fsWrite">
<parameter name="path">wealthy-leaf-backend/services/fundDataService.jsta Service - Real API Integration
const axios = require('axios');
const redis = require('redis');

class FundDataService {
  constructor() {
    this.amfiAPI = process.env.AMFI_API_URL;
    this.mfCentralAPI = process.env.MF_CENTRAL_API_URL;
    this.redisClient = redis.createClient();
    this.cacheTimeout = 3600; // 1 hour
  }

  // Get all mutual funds
  async getAllFunds() {
    try {
      const cacheKey = 'all_funds';
      const cachedData = await this.redisClient.get(cacheKey);
      
      if (cachedData) {
        return JSON.parse(cachedData);
      }

      const response = await axios.get(`${this.amfiAPI}/funds`, {
        headers: {
          'Authorization': `Bearer ${process.env.AMFI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const funds = response.data.map(fund => ({
        id: fund.schemeCode,
        name: fund.schemeName,
        amc: fund.amcName,
        category: fund.schemeCategory,
        nav: parseFloat(fund.nav),
        aum: parseInt(fund.aum),
        expenseRatio: parseFloat(fund.expenseRatio),
        returns1Y: parseFloat(fund.returns1Y),
        returns3Y: parseFloat(fund.returns3Y),
        returns5Y: parseFloat(fund.returns5Y),
        riskRating: fund.riskRating,
        rating: parseFloat(fund.rating),
        minInvestment: parseInt(fund.minInvestment)
      }));

      // Cache the data
      await this.redisClient.setex(cacheKey, this.cacheTimeout, JSON.stringify(funds));
      
      return funds;
    } catch (error) {
      console.error('Error fetching funds:', error);
      throw new Error('Failed to fetch fund data');
    }
  }

  // Get fund NAV history
  async getFundNAVHistory(schemeCode, days = 30) {
    try {
      const response = await axios.get(`${this.mfCentralAPI}/nav/${schemeCode}`, {
        params: { days },
        headers: {
          'Authorization': `Bearer ${process.env.MF_CENTRAL_API_KEY}`
        }
      });

      return response.data.map(nav => ({
        date: nav.date,
        nav: parseFloat(nav.nav)
      }));
    } catch (error) {
      console.error('Error fetching NAV history:', error);
      throw new Error('Failed to fetch NAV history');
    }
  }

  // Get fund performance metrics
  async getFundPerformance(schemeCode) {
    try {
      const response = await axios.get(`${this.mfCentralAPI}/performance/${schemeCode}`, {
        headers: {
          'Authorization': `Bearer ${process.env.MF_CENTRAL_API_KEY}`
        }
      });

      return {
        returns: {
          '1D': parseFloat(response.data.returns1D),
          '1W': parseFloat(response.data.returns1W),
          '1M': parseFloat(response.data.returns1M),
          '3M': parseFloat(response.data.returns3M),
          '6M': parseFloat(response.data.returns6M),
          '1Y': parseFloat(response.data.returns1Y),
          '3Y': parseFloat(response.data.returns3Y),
          '5Y': parseFloat(response.data.returns5Y)
        },
        volatility: parseFloat(response.data.volatility),
        sharpeRatio: parseFloat(response.data.sharpeRatio),
        alpha: parseFloat(response.data.alpha),
        beta: parseFloat(response.data.beta)
      };
    } catch (error) {
      console.error('Error fetching fund performance:', error);
      throw new Error('Failed to fetch fund performance');
    }
  }

  // Update fund data (scheduled job)
  async updateFundData() {
    try {
      console.log('Starting fund data update...');
      
      const funds = await this.getAllFunds();
      
      // Update database with latest fund data
      for (const fund of funds) {
        await this.updateFundInDatabase(fund);
      }
      
      console.log(`Updated ${funds.length} funds successfully`);
    } catch (error) {
      console.error('Error updating fund data:', error);
    }
  }

  async updateFundInDatabase(fundData) {
    // Database update logic here
    // This would use your ORM (Sequelize, Prisma, etc.)
  }
}

module.exports = FundDataService;