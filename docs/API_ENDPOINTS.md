# Banking System API Endpoints

All requests should include the `Authorization: Bearer {token}` header (except auth endpoints).

Base URL: `http://localhost:5000/api`

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Request:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe"
    },
    "token": "jwt_token_here"
  }
}
```

---

### 2. Login User
**POST** `/auth/login`

Request:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "jwt_token_here"
  }
}
```

---

### 3. Get Current User
**GET** `/auth/me`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "User retrieved successfully",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "phone": null,
    "date_of_birth": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

## Account Endpoints

### 4. Get All User Accounts
**GET** `/accounts`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Accounts retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "account_number": "ACC1234567890",
      "account_type": "checking",
      "balance": 5000.00,
      "currency": "USD",
      "status": "active",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### 5. Get Account Details
**GET** `/accounts/{accountId}`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Account details retrieved",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "account_number": "ACC1234567890",
    "account_type": "checking",
    "balance": 5000.00,
    "currency": "USD",
    "status": "active",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### 6. Create New Account
**POST** `/accounts`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "account_type": "savings"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Account created successfully",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "account_number": "ACC1234567890",
    "account_type": "savings",
    "balance": 0.00,
    "currency": "USD",
    "status": "active",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

## Transaction Endpoints

### 7. Get Account Transactions
**GET** `/transactions/{accountId}/transactions?limit=50&offset=0`

Headers: `Authorization: Bearer {token}`

Query Parameters:
- `limit` (optional): Number of transactions to return (default: 50)
- `offset` (optional): Number of transactions to skip (default: 0)

Response (200):
```json
{
  "statusCode": 200,
  "message": "Transactions retrieved successfully",
  "data": {
    "transactions": [
      {
        "id": "uuid",
        "account_id": "uuid",
        "type": "deposit",
        "amount": 500.00,
        "recipient_account_id": null,
        "description": "Salary deposit",
        "status": "completed",
        "created_at": "2024-01-02T00:00:00Z"
      }
    ],
    "pagination": {
      "limit": 50,
      "offset": 0,
      "total": 10
    }
  }
}
```

---

### 8. Deposit Money
**POST** `/transactions/{accountId}/deposit`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "amount": 500.00,
  "description": "Salary deposit"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Deposit successful",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "type": "deposit",
    "amount": 500.00,
    "recipient_account_id": null,
    "description": "Salary deposit",
    "status": "completed",
    "created_at": "2024-01-02T00:00:00Z"
  }
}
```

---

### 9. Withdraw Money
**POST** `/transactions/{accountId}/withdraw`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "amount": 100.00,
  "description": "ATM withdrawal"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Withdrawal successful",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "type": "withdrawal",
    "amount": 100.00,
    "recipient_account_id": null,
    "description": "ATM withdrawal",
    "status": "completed",
    "created_at": "2024-01-02T00:00:00Z"
  }
}
```

---

### 10. Transfer Money
**POST** `/transactions/{accountId}/transfer`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "toAccountId": "recipient_account_uuid",
  "amount": 250.00,
  "description": "Payment to friend"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Transfer successful",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "type": "transfer",
    "amount": 250.00,
    "recipient_account_id": "recipient_account_uuid",
    "description": "Payment to friend",
    "status": "completed",
    "created_at": "2024-01-02T00:00:00Z"
  }
}
```

---

## Bill Endpoints

### 11. Get Account Bills
**GET** `/bills/{accountId}/bills`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Bills retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "account_id": "uuid",
      "payee_name": "Electric Company",
      "amount": 150.00,
      "due_date": "2024-02-15",
      "status": "pending",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### 12. Create Bill
**POST** `/bills/{accountId}/bills`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "payee_name": "Electric Company",
  "amount": 150.00,
  "due_date": "2024-02-15"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Bill created successfully",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "payee_name": "Electric Company",
    "amount": 150.00,
    "due_date": "2024-02-15",
    "status": "pending",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### 13. Pay Bill
**POST** `/bills/{accountId}/bills/{billId}/pay`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Bill paid successfully",
  "data": {
    "bill": {
      "id": "uuid",
      "status": "paid",
      ...
    },
    "transaction": {
      "id": "uuid",
      "type": "payment",
      ...
    }
  }
}
```

---

### 14. Delete Bill
**DELETE** `/bills/{accountId}/bills/{billId}`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Bill deleted successfully"
}
```

---

## Savings Goals Endpoints

### 15. Get Account Savings Goals
**GET** `/savings/{accountId}/goals`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Savings goals retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "account_id": "uuid",
      "goal_name": "Vacation Fund",
      "target_amount": 5000.00,
      "current_amount": 1000.00,
      "deadline": "2024-12-31",
      "status": "active",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### 16. Create Savings Goal
**POST** `/savings/{accountId}/goals`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "goal_name": "Vacation Fund",
  "target_amount": 5000.00,
  "deadline": "2024-12-31"
}
```

Response (201):
```json
{
  "statusCode": 201,
  "message": "Savings goal created successfully",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "goal_name": "Vacation Fund",
    "target_amount": 5000.00,
    "current_amount": 0.00,
    "deadline": "2024-12-31",
    "status": "active",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

---

### 17. Contribute to Goal
**POST** `/savings/{accountId}/goals/{goalId}/contribute`

Headers: `Authorization: Bearer {token}`

Request:
```json
{
  "amount": 500.00
}
```

Response (200):
```json
{
  "statusCode": 200,
  "message": "Contribution successful",
  "data": {
    "id": "uuid",
    "account_id": "uuid",
    "goal_name": "Vacation Fund",
    "target_amount": 5000.00,
    "current_amount": 1500.00,
    "deadline": "2024-12-31",
    "status": "active",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-02T00:00:00Z"
  }
}
```

---

### 18. Delete Savings Goal
**DELETE** `/savings/{accountId}/goals/{goalId}`

Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "statusCode": 200,
  "message": "Savings goal deleted successfully"
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "statusCode": 400,
  "message": "Error description",
  "errors": {}
}
```

### Common Error Codes
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (user doesn't have access)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

---

## Status Codes Summary

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Something went wrong |

---

For implementation examples, see the frontend code in `frontend/src/services/api.ts`
