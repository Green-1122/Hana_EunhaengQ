# Hana Banking System

A complete full-stack online banking system built with React, Node.js/Express, and MySQL. This system provides comprehensive banking features including account management, money transfers, bill payments, savings goals tracking, and loan management.

## Features

✅ **User Authentication**
- Register and login functionality
- JWT-based token authentication
- Secure password hashing with bcryptjs

✅ **Account Management**
- Create multiple accounts (checking, savings)
- View account details and balance
- Real-time balance updates

✅ **Money Transfers & Payments**
- Deposit and withdraw funds
- Transfer money between accounts
- Transaction history tracking

✅ **Bill Payments**
- Create and manage bills
- Pay bills directly from accounts
- Bill status tracking (pending, paid, overdue)

✅ **Savings Goals**
- Set and track savings goals
- Contribute to goals incrementally
- Goal completion tracking

✅ **Loan Management**
- Apply for and manage loans
- Track loan payments
- Remaining balance calculation

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MySQL 8.0+
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **CORS**: Enabled for frontend communication

### Frontend
- **Library**: React 18
- **Language**: TypeScript
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API

## Project Structure

```
Hana_EunhaengQ/
├── backend/
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   ├── controllers/       # Request handlers
│   │   ├── middleware/        # Auth & error handling
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Utility functions
│   │   ├── database/          # DB connection & init
│   │   └── index.ts           # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── context/           # React Context
│   │   ├── styles/            # CSS styles
│   │   ├── App.tsx            # Main app
│   │   └── index.tsx          # React entry point
│   ├── public/                # Static files
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── docs/                      # Documentation

```

## Installation & Setup

### Prerequisites
- Node.js 16+
- MySQL 8.0+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure your `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=banking_system
DB_PORT=3306
JWT_SECRET=your_secret_key
```

5. Create the database (MySQL):
```bash
mysql -u root -p -e "CREATE DATABASE banking_system;"
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}

Response: {
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "jwt_token"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: {
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "jwt_token"
  }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer {token}

Response: {
  "statusCode": 200,
  "message": "User retrieved successfully",
  "data": { ... }
}
```

### Account Endpoints

#### Get All Accounts
```
GET /accounts
Authorization: Bearer {token}
```

#### Get Account Details
```
GET /accounts/{accountId}
Authorization: Bearer {token}
```

#### Create New Account
```
POST /accounts
Authorization: Bearer {token}
Content-Type: application/json

{
  "account_type": "savings"
}
```

### Transaction Endpoints

#### Get Transactions
```
GET /transactions/{accountId}/transactions?limit=50&offset=0
Authorization: Bearer {token}
```

#### Deposit
```
POST /transactions/{accountId}/deposit
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 500,
  "description": "Salary deposit"
}
```

#### Withdraw
```
POST /transactions/{accountId}/withdraw
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 100,
  "description": "ATM withdrawal"
}
```

#### Transfer
```
POST /transactions/{accountId}/transfer
Authorization: Bearer {token}
Content-Type: application/json

{
  "toAccountId": "recipient_account_id",
  "amount": 250,
  "description": "Payment to friend"
}
```

### Bill Endpoints

#### Get Bills
```
GET /bills/{accountId}/bills
Authorization: Bearer {token}
```

#### Create Bill
```
POST /bills/{accountId}/bills
Authorization: Bearer {token}
Content-Type: application/json

{
  "payee_name": "Electric Company",
  "amount": 150,
  "due_date": "2024-02-15"
}
```

#### Pay Bill
```
POST /bills/{accountId}/bills/{billId}/pay
Authorization: Bearer {token}
```

#### Delete Bill
```
DELETE /bills/{accountId}/bills/{billId}
Authorization: Bearer {token}
```

### Savings Goals Endpoints

#### Get Savings Goals
```
GET /savings/{accountId}/goals
Authorization: Bearer {token}
```

#### Create Goal
```
POST /savings/{accountId}/goals
Authorization: Bearer {token}
Content-Type: application/json

{
  "goal_name": "Vacation Fund",
  "target_amount": 5000,
  "deadline": "2024-12-31"
}
```

#### Contribute to Goal
```
POST /savings/{accountId}/goals/{goalId}/contribute
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 500
}
```

#### Delete Goal
```
DELETE /savings/{accountId}/goals/{goalId}
Authorization: Bearer {token}
```

## Database Schema

### Users Table
- `id` (VARCHAR 36): Primary key
- `email` (VARCHAR 255): Unique email
- `password` (VARCHAR 255): Hashed password
- `first_name` (VARCHAR 255)
- `last_name` (VARCHAR 255)
- `phone` (VARCHAR 20): Optional
- `date_of_birth` (DATE): Optional
- `created_at`, `updated_at`: Timestamps

### Accounts Table
- `id` (VARCHAR 36): Primary key
- `user_id` (VARCHAR 36): Foreign key to users
- `account_number` (VARCHAR 20): Unique account number
- `account_type` (ENUM): 'savings' or 'checking'
- `balance` (DECIMAL 15,2)
- `currency` (VARCHAR 3): Default 'USD'
- `status` (ENUM): 'active', 'inactive', 'frozen'
- `created_at`, `updated_at`: Timestamps

### Transactions Table
- `id` (VARCHAR 36): Primary key
- `account_id` (VARCHAR 36): Foreign key to accounts
- `type` (ENUM): 'deposit', 'withdrawal', 'transfer', 'payment'
- `amount` (DECIMAL 15,2)
- `recipient_account_id` (VARCHAR 36): Optional, for transfers
- `description` (VARCHAR 255)
- `status` (ENUM): 'pending', 'completed', 'failed'
- `created_at`: Timestamp

### Bills Table
- `id` (VARCHAR 36): Primary key
- `account_id` (VARCHAR 36): Foreign key
- `payee_name` (VARCHAR 255)
- `amount` (DECIMAL 15,2)
- `due_date` (DATE)
- `status` (ENUM): 'pending', 'paid', 'overdue'
- `created_at`, `updated_at`: Timestamps

### Savings Goals Table
- `id` (VARCHAR 36): Primary key
- `account_id` (VARCHAR 36): Foreign key
- `goal_name` (VARCHAR 255)
- `target_amount` (DECIMAL 15,2)
- `current_amount` (DECIMAL 15,2)
- `deadline` (DATE): Optional
- `status` (ENUM): 'active', 'completed', 'cancelled'
- `created_at`, `updated_at`: Timestamps

### Loans Table
- `id` (VARCHAR 36): Primary key
- `account_id` (VARCHAR 36): Foreign key
- `principal_amount` (DECIMAL 15,2)
- `interest_rate` (DECIMAL 5,2)
- `loan_term_months` (INT)
- `monthly_payment` (DECIMAL 15,2)
- `remaining_balance` (DECIMAL 15,2)
- `status` (ENUM): 'active', 'completed', 'defaulted'
- `start_date` (DATE)
- `created_at`, `updated_at`: Timestamps

## Security Features

- 🔐 **Password Hashing**: Bcryptjs with salt rounds
- 🔐 **JWT Authentication**: Secure token-based auth
- 🔐 **CORS Protection**: Configured for frontend
- 🔐 **SQL Injection Prevention**: Parameterized queries
- 🔐 **Authorization Checks**: User ownership verification
- 🔐 **Error Messages**: Non-descriptive error responses

## Running the Application

1. **Backend**: 
```bash
cd backend
npm run dev
```

2. **Frontend** (in another terminal):
```bash
cd frontend
npm start
```

3. **Access the application**:
Open your browser and go to `http://localhost:3000`

## Development

### Build Backend
```bash
cd backend
npm run build
npm start
```

### Build Frontend
```bash
cd frontend
npm run build
```

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Port Already in Use
- Backend default port: 5000
- Frontend default port: 3000
- Change in `.env` files if needed

### CORS Errors
- Ensure frontend URL is in backend CORS config
- Check API URL in frontend `.env`

## Future Enhancements

- [ ] Two-factor authentication
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reports
- [ ] Scheduled transactions
- [ ] Investment portfolio management
- [ ] Credit card integration
- [ ] Cryptocurrency wallet
- [ ] Real-time notifications
- [ ] Machine learning for fraud detection
- [ ] API rate limiting

## License

MIT License - feel free to use this for educational or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ for secure and user-friendly banking**
