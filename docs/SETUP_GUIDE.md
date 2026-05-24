# Quick Setup Guide

## Prerequisites
- Node.js 16+ and npm
- MySQL 8.0+ server running
- Git (optional, for version control)

## Option 1: Quick Setup (Manual)

### Step 1: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=banking_system
```

Create the database:
```bash
mysql -u root -p -e "CREATE DATABASE banking_system;"
```

Start the backend:
```bash
npm run dev
```

### Step 2: Frontend Setup (New Terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

### Step 3: Access the Application
Open your browser to: `http://localhost:3000`

---

## Option 2: Docker Setup (Recommended)

### Prerequisites
- Docker
- Docker Compose

### Run with Docker
```bash
# From root directory
docker-compose up
```

This will:
- Set up MySQL database
- Start backend server on port 5000
- Start frontend on port 3000

Access the application at: `http://localhost:3000`

---

## Testing the System

### 1. Register a New User
- Go to `http://localhost:3000/register`
- Fill in credentials and click Register
- You'll be automatically logged in

### 2. Create Accounts
- After login, click "Add Account"
- Choose account type (checking/savings)
- You now have two account types

### 3. Make Transactions
- Click on "Transactions" tab
- Use Deposit/Withdraw/Transfer buttons
- View transaction history

### 4. Manage Bills
- Click on "Bills" tab
- Add a bill with payee name, amount, and due date
- Pay bills from your accounts

### 5. Set Savings Goals
- Click on "Savings Goals" tab
- Create a goal with name, target amount, and deadline
- Contribute to goals incrementally

---

## Database Schema Initialization

The database tables are automatically created when the backend starts for the first time.

Tables created:
- `users` - User accounts
- `accounts` - Bank accounts
- `transactions` - Transaction records
- `bills` - Bills management
- `savings_goals` - Savings goals
- `loans` - Loan records
- `loan_payments` - Loan payment history

---

## Development Commands

### Backend
```bash
cd backend
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
npm test             # Run tests
```

### Frontend
```bash
cd frontend
npm start            # Start dev server
npm run build        # Build for production
npm test             # Run tests
```

---

## Troubleshooting

### "Database connection failed"
- Check MySQL is running: `mysql -u root -p`
- Verify .env credentials match your MySQL setup
- Ensure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### "Port 5000 already in use"
- Change PORT in backend/.env to a different port (e.g., 5001)
- Update frontend API_URL accordingly

### "Port 3000 already in use"
- Use: `PORT=3001 npm start` in frontend

### "CORS error"
- Ensure backend is running
- Check API_URL in frontend/.env matches backend URL
- Verify CORS is enabled in backend (should be by default)

---

## Default Test User

After first run, you can create a test user:
```
Email: test@example.com
Password: password123
First Name: Test
Last Name: User
```

---

## API Testing

Use Postman or curl to test endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "first_name": "John",
    "last_name": "Doe"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# Get accounts (use token from login)
curl -X GET http://localhost:5000/api/accounts \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Next Steps

1. Customize styling in `frontend/src/styles/`
2. Add more features as needed
3. Set up CI/CD pipeline
4. Deploy to production (Heroku, AWS, etc.)
5. Enable SSL/TLS for security
6. Implement additional security measures

---

For detailed API documentation, see [API_ENDPOINTS.md](./API_ENDPOINTS.md)
