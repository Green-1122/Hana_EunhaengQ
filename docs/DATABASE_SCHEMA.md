# Database Schema Documentation

## Overview

The Banking System uses MySQL as its relational database. The schema consists of 7 main tables designed to handle user accounts, transactions, bills, savings goals, and loans.

---

## Tables

### 1. Users Table

Stores user account information and credentials.

```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `email`: User's email (unique)
- `password`: Hashed password (bcryptjs)
- `first_name`: User's first name
- `last_name`: User's last name
- `phone`: Optional phone number
- `date_of_birth`: Optional date of birth
- `created_at`: Account creation timestamp
- `updated_at`: Last update timestamp

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `email`

---

### 2. Accounts Table

Stores bank account information for users.

```sql
CREATE TABLE accounts (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  account_number VARCHAR(20) UNIQUE NOT NULL,
  account_type ENUM('savings', 'checking') DEFAULT 'checking',
  balance DECIMAL(15, 2) DEFAULT 0.00,
  currency VARCHAR(3) DEFAULT 'USD',
  status ENUM('active', 'inactive', 'frozen') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `user_id`: Foreign key to users table
- `account_number`: Unique account number (generated)
- `account_type`: 'savings' or 'checking'
- `balance`: Current account balance
- `currency`: Currency code (default USD)
- `status`: Account status (active/inactive/frozen)
- `created_at`: Account creation timestamp
- `updated_at`: Last update timestamp

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `account_number`
- FOREIGN KEY on `user_id`

---

### 3. Transactions Table

Records all financial transactions (deposits, withdrawals, transfers, payments).

```sql
CREATE TABLE transactions (
  id VARCHAR(36) PRIMARY KEY,
  account_id VARCHAR(36) NOT NULL,
  type ENUM('deposit', 'withdrawal', 'transfer', 'payment') NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  recipient_account_id VARCHAR(36),
  description VARCHAR(255),
  status ENUM('pending', 'completed', 'failed') DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  FOREIGN KEY (recipient_account_id) REFERENCES accounts(id) ON DELETE SET NULL,
  INDEX (account_id),
  INDEX (created_at)
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `account_id`: Foreign key to accounts table
- `type`: Transaction type
- `amount`: Transaction amount
- `recipient_account_id`: For transfers (foreign key)
- `description`: Transaction description/memo
- `status`: Transaction status
- `created_at`: Transaction timestamp

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `account_id`
- FOREIGN KEY on `recipient_account_id`
- INDEX on `account_id` (for quick lookups)
- INDEX on `created_at` (for sorting/filtering)

---

### 4. Bills Table

Manages bills that users need to pay.

```sql
CREATE TABLE bills (
  id VARCHAR(36) PRIMARY KEY,
  account_id VARCHAR(36) NOT NULL,
  payee_name VARCHAR(255) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  due_date DATE NOT NULL,
  status ENUM('pending', 'paid', 'overdue') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
  INDEX (account_id),
  INDEX (due_date)
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `account_id`: Foreign key to accounts table
- `payee_name`: Name of the payee/biller
- `amount`: Bill amount
- `due_date`: Payment due date
- `status`: Bill status (pending/paid/overdue)
- `created_at`: Bill creation timestamp
- `updated_at`: Last update timestamp

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `account_id`
- INDEX on `account_id` (for quick lookups)
- INDEX on `due_date` (for filtering/sorting)

---

### 5. Savings Goals Table

Tracks user-defined savings goals.

```sql
CREATE TABLE savings_goals (
  id VARCHAR(36) PRIMARY KEY,
  account_id VARCHAR(36) NOT NULL,
  goal_name VARCHAR(255) NOT NULL,
  target_amount DECIMAL(15, 2) NOT NULL,
  current_amount DECIMAL(15, 2) DEFAULT 0.00,
  deadline DATE,
  status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `account_id`: Foreign key to accounts table
- `goal_name`: Name of the savings goal
- `target_amount`: Target amount to save
- `current_amount`: Amount saved so far
- `deadline`: Optional deadline for the goal
- `status`: Goal status (active/completed/cancelled)
- `created_at`: Goal creation timestamp
- `updated_at`: Last update timestamp

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `account_id`

---

### 6. Loans Table

Manages user loans and loan information.

```sql
CREATE TABLE loans (
  id VARCHAR(36) PRIMARY KEY,
  account_id VARCHAR(36) NOT NULL,
  principal_amount DECIMAL(15, 2) NOT NULL,
  interest_rate DECIMAL(5, 2) NOT NULL,
  loan_term_months INT NOT NULL,
  monthly_payment DECIMAL(15, 2) NOT NULL,
  remaining_balance DECIMAL(15, 2) NOT NULL,
  status ENUM('active', 'completed', 'defaulted') DEFAULT 'active',
  start_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `account_id`: Foreign key to accounts table
- `principal_amount`: Original loan amount
- `interest_rate`: Annual interest rate (%)
- `loan_term_months`: Loan duration in months
- `monthly_payment`: Monthly payment amount
- `remaining_balance`: Outstanding balance
- `status`: Loan status (active/completed/defaulted)
- `start_date`: Loan start date
- `created_at`: Loan creation timestamp
- `updated_at`: Last update timestamp

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `account_id`

---

### 7. Loan Payments Table

Records individual loan payments.

```sql
CREATE TABLE loan_payments (
  id VARCHAR(36) PRIMARY KEY,
  loan_id VARCHAR(36) NOT NULL,
  payment_amount DECIMAL(15, 2) NOT NULL,
  payment_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (loan_id) REFERENCES loans(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique identifier (UUID)
- `loan_id`: Foreign key to loans table
- `payment_amount`: Payment amount
- `payment_date`: Date of payment
- `created_at`: Record creation timestamp

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `loan_id`

---

## Relationships Diagram

```
Users (1) ──── (Many) Accounts
  │
  └──┬── (Many) Transactions
     └── (Many) Bills
     └── (Many) Savings_Goals
     └── (Many) Loans

Accounts (1) ──── (Many) Transactions
    │
    ├── (Many) Bills
    ├── (Many) Savings_Goals
    └── (Many) Loans

Loans (1) ──── (Many) Loan_Payments

Transactions:
  - account_id: Links to source account
  - recipient_account_id: Links to destination account (for transfers)
```

---

## Constraints & Business Rules

### Foreign Key Constraints
- Deleting a user cascades to all their accounts
- Deleting an account cascades to transactions, bills, savings goals, and loans
- Deleting a loan cascades to loan payments
- Deleting a transaction for a transfer sets recipient_account_id to NULL

### Unique Constraints
- User email must be unique
- Account number must be unique

### Default Values
- Account balance: 0.00
- Account type: checking
- Account currency: USD
- Account status: active
- Transaction status: completed
- Bill status: pending
- Savings goal status: active
- Loan status: active

### Enums & Valid Values
- **account_type**: 'savings', 'checking'
- **account_status**: 'active', 'inactive', 'frozen'
- **transaction_type**: 'deposit', 'withdrawal', 'transfer', 'payment'
- **transaction_status**: 'pending', 'completed', 'failed'
- **bill_status**: 'pending', 'paid', 'overdue'
- **goal_status**: 'active', 'completed', 'cancelled'
- **loan_status**: 'active', 'completed', 'defaulted'

---

## Data Types

- **VARCHAR(36)**: UUID identifiers
- **VARCHAR(255)**: Names, descriptions, emails
- **VARCHAR(20)**: Phone, account numbers
- **VARCHAR(3)**: Currency codes (ISO 4217)
- **DECIMAL(15, 2)**: Monetary amounts (max: $999,999,999.99)
- **DECIMAL(5, 2)**: Interest rates (max: 999.99%)
- **INT**: Counts, months
- **DATE**: Dates without time
- **TIMESTAMP**: Date and time with timezone
- **ENUM**: Predefined string values

---

## Query Examples

### Get All Accounts for a User
```sql
SELECT * FROM accounts 
WHERE user_id = 'user-uuid';
```

### Get Recent Transactions
```sql
SELECT * FROM transactions 
WHERE account_id = 'account-uuid' 
ORDER BY created_at DESC 
LIMIT 50;
```

### Get Pending Bills
```sql
SELECT * FROM bills 
WHERE account_id = 'account-uuid' 
  AND status = 'pending' 
ORDER BY due_date ASC;
```

### Calculate Savings Progress
```sql
SELECT 
  goal_name,
  target_amount,
  current_amount,
  (current_amount / target_amount * 100) as progress_percent
FROM savings_goals 
WHERE account_id = 'account-uuid' 
  AND status = 'active';
```

### Get Active Loans
```sql
SELECT * FROM loans 
WHERE account_id = 'account-uuid' 
  AND status = 'active';
```

---

## Performance Considerations

1. **Indexes**: Created on frequently queried columns
   - `transactions.account_id` for quick lookups
   - `transactions.created_at` for sorting
   - `bills.due_date` for filtering overdue bills
   - `accounts.user_id` for user-specific queries

2. **Data Types**: Using appropriate sizes
   - DECIMAL for monetary values (precision)
   - VARCHAR(36) for UUIDs (fixed size)
   - ENUM for status fields (storage efficient)

3. **Foreign Keys**: Maintain referential integrity
   - Cascade deletes on user/account deletion
   - Prevent orphaned records

---

## Backup & Recovery

Recommended backup frequency: Daily

```bash
# Backup
mysqldump -u root -p banking_system > backup.sql

# Restore
mysql -u root -p banking_system < backup.sql
```

---

For more information, see the main [README.md](../README.md)
