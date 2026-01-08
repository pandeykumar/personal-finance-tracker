# Finance Tracker API Documentation

Base URL: `http://localhost:3001/api`

## Table of Contents
- [Transactions](#transactions)
- [Categories](#categories)
- [Statistics](#statistics)
- [Error Handling](#error-handling)

---

## Transactions

### List Transactions
Get all transactions with optional filtering.

**Endpoint:** `GET /api/transactions`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `type` | string | Filter by type: `income` or `expense` |
| `categoryId` | integer | Filter by category ID |
| `startDate` | string | Filter transactions from this date (YYYY-MM-DD) |
| `endDate` | string | Filter transactions until this date (YYYY-MM-DD) |
| `limit` | integer | Number of results to return (default: 50) |
| `offset` | integer | Number of results to skip (default: 0) |

**Example Request:**
```bash
curl "http://localhost:3001/api/transactions?type=expense&startDate=2024-01-01&limit=10"
```

**Response:**
```json
{
  "transactions": [
    {
      "id": 1,
      "type": "expense",
      "amount": 45.99,
      "category_id": 3,
      "category_name": "Groceries",
      "category_color": "#10B981",
      "category_icon": "ShoppingCart",
      "description": "Weekly groceries",
      "date": "2024-01-15",
      "created_at": "2024-01-15 10:30:00",
      "updated_at": "2024-01-15 10:30:00"
    }
  ],
  "pagination": {
    "total": 123,
    "limit": 10,
    "offset": 0
  }
}
```

### Get Single Transaction
Get a specific transaction by ID.

**Endpoint:** `GET /api/transactions/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Transaction ID |

**Example Request:**
```bash
curl "http://localhost:3001/api/transactions/1"
```

**Response:**
```json
{
  "id": 1,
  "type": "expense",
  "amount": 45.99,
  "category_id": 3,
  "category_name": "Groceries",
  "category_color": "#10B981",
  "category_icon": "ShoppingCart",
  "description": "Weekly groceries",
  "date": "2024-01-15",
  "created_at": "2024-01-15 10:30:00",
  "updated_at": "2024-01-15 10:30:00"
}
```

### Create Transaction
Create a new transaction.

**Endpoint:** `POST /api/transactions`

**Request Body:**
```json
{
  "type": "expense",
  "amount": 45.99,
  "categoryId": 3,
  "description": "Weekly groceries",
  "date": "2024-01-15"
}
```

**Validation Rules:**
- `type`: Required. Must be "income" or "expense"
- `amount`: Required. Must be a positive number
- `categoryId`: Required. Must exist in categories table
- `description`: Optional. Max 500 characters
- `date`: Required. Must be a valid date (YYYY-MM-DD)
- Category type must match transaction type

**Example Request:**
```bash
curl -X POST "http://localhost:3001/api/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "amount": 45.99,
    "categoryId": 3,
    "description": "Weekly groceries",
    "date": "2024-01-15"
  }'
```

**Response:** (201 Created)
```json
{
  "id": 124,
  "type": "expense",
  "amount": 45.99,
  "category_id": 3,
  "description": "Weekly groceries",
  "date": "2024-01-15",
  "created_at": "2024-01-15 10:30:00",
  "updated_at": "2024-01-15 10:30:00"
}
```

### Update Transaction
Update an existing transaction.

**Endpoint:** `PUT /api/transactions/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Transaction ID |

**Request Body:** (all fields optional)
```json
{
  "type": "expense",
  "amount": 50.00,
  "categoryId": 4,
  "description": "Updated description",
  "date": "2024-01-16"
}
```

**Example Request:**
```bash
curl -X PUT "http://localhost:3001/api/transactions/1" \
  -H "Content-Type: application/json" \
  -d '{"amount": 50.00}'
```

**Response:**
```json
{
  "id": 1,
  "type": "expense",
  "amount": 50.00,
  "category_id": 3,
  "description": "Weekly groceries",
  "date": "2024-01-15",
  "created_at": "2024-01-15 10:30:00",
  "updated_at": "2024-01-15 11:00:00"
}
```

### Delete Transaction
Delete a transaction.

**Endpoint:** `DELETE /api/transactions/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Transaction ID |

**Example Request:**
```bash
curl -X DELETE "http://localhost:3001/api/transactions/1"
```

**Response:** (200 OK)
```json
{
  "message": "Transaction deleted successfully",
  "id": 1
}
```

---

## Categories

### List Categories
Get all categories with optional type filtering.

**Endpoint:** `GET /api/categories`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `type` | string | Filter by type: `income` or `expense` |

**Example Request:**
```bash
curl "http://localhost:3001/api/categories?type=expense"
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Groceries",
    "type": "expense",
    "color": "#10B981",
    "icon": "ShoppingCart",
    "created_at": "2024-01-01 00:00:00"
  }
]
```

### Get Single Category
Get a specific category by ID.

**Endpoint:** `GET /api/categories/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Category ID |

**Example Request:**
```bash
curl "http://localhost:3001/api/categories/1"
```

**Response:**
```json
{
  "id": 1,
  "name": "Groceries",
  "type": "expense",
  "color": "#10B981",
  "icon": "ShoppingCart",
  "created_at": "2024-01-01 00:00:00"
}
```

### Create Category
Create a new category.

**Endpoint:** `POST /api/categories`

**Request Body:**
```json
{
  "name": "Custom Category",
  "type": "expense",
  "color": "#3B82F6",
  "icon": "Star"
}
```

**Validation Rules:**
- `name`: Required. Must be unique. Max 100 characters
- `type`: Required. Must be "income" or "expense"
- `color`: Required. Must be a valid hex color (#RRGGBB)
- `icon`: Optional. Icon name from lucide-react

**Example Request:**
```bash
curl -X POST "http://localhost:3001/api/categories" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Custom Category",
    "type": "expense",
    "color": "#3B82F6",
    "icon": "Star"
  }'
```

**Response:** (201 Created)
```json
{
  "id": 14,
  "name": "Custom Category",
  "type": "expense",
  "color": "#3B82F6",
  "icon": "Star",
  "created_at": "2024-01-15 10:30:00"
}
```

### Update Category
Update an existing category.

**Endpoint:** `PUT /api/categories/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Category ID |

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "color": "#EF4444",
  "icon": "Heart"
}
```

**Example Request:**
```bash
curl -X PUT "http://localhost:3001/api/categories/1" \
  -H "Content-Type: application/json" \
  -d '{"color": "#EF4444"}'
```

**Response:**
```json
{
  "id": 1,
  "name": "Groceries",
  "type": "expense",
  "color": "#EF4444",
  "icon": "ShoppingCart",
  "created_at": "2024-01-01 00:00:00"
}
```

### Delete Category
Delete a category (only if it has no transactions).

**Endpoint:** `DELETE /api/categories/:id`

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | integer | Category ID |

**Example Request:**
```bash
curl -X DELETE "http://localhost:3001/api/categories/14"
```

**Success Response:** (200 OK)
```json
{
  "message": "Category deleted successfully",
  "id": 14
}
```

**Error Response:** (400 Bad Request)
```json
{
  "error": "Cannot delete category with 5 transaction(s). Please reassign or delete those transactions first."
}
```

---

## Statistics

### Summary Statistics
Get overall financial summary.

**Endpoint:** `GET /api/stats/summary`

**Example Request:**
```bash
curl "http://localhost:3001/api/stats/summary"
```

**Response:**
```json
{
  "totalIncome": 94337.51,
  "totalExpenses": 23513.07,
  "netIncome": 70824.44,
  "transactionCount": 123,
  "incomeCount": 25,
  "expenseCount": 98
}
```

### Category Breakdown
Get spending/income breakdown by category.

**Endpoint:** `GET /api/stats/by-category`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `type` | string | Filter by type: `income` or `expense` |

**Example Request:**
```bash
curl "http://localhost:3001/api/stats/by-category?type=expense"
```

**Response:**
```json
[
  {
    "categoryId": 3,
    "categoryName": "Groceries",
    "color": "#10B981",
    "icon": "ShoppingCart",
    "total": 4523.45,
    "count": 23,
    "percentage": 19.24
  }
]
```

### Monthly Trends
Get monthly income/expense trends.

**Endpoint:** `GET /api/stats/trends`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `months` | integer | Number of months to include (default: 6) |

**Example Request:**
```bash
curl "http://localhost:3001/api/stats/trends?months=6"
```

**Response:**
```json
[
  {
    "month": "2024-01",
    "income": 15000.00,
    "expenses": 3500.00,
    "net": 11500.00
  },
  {
    "month": "2024-02",
    "income": 16000.00,
    "expenses": 3200.00,
    "net": 12800.00
  }
]
```

---

## Error Handling

### Error Response Format
All errors follow this format:

```json
{
  "error": "Error message here",
  "details": [
    {
      "type": "field",
      "msg": "Specific validation error",
      "path": "fieldName",
      "location": "body"
    }
  ]
}
```

### HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created successfully |
| 400 | Bad request (validation error) |
| 404 | Resource not found |
| 500 | Internal server error |

### Common Errors

**Validation Error:**
```json
{
  "error": "Validation failed",
  "details": [
    {
      "type": "field",
      "msg": "Amount must be a positive number",
      "path": "amount",
      "location": "body"
    }
  ]
}
```

**Not Found:**
```json
{
  "error": "Transaction not found"
}
```

**Category Type Mismatch:**
```json
{
  "error": "Transaction type must match category type"
}
```

**Foreign Key Constraint:**
```json
{
  "error": "Cannot delete category with 5 transaction(s). Please reassign or delete those transactions first."
}
```

---

## Rate Limiting

Currently, there are no rate limits on the API. This is a single-user application running locally.

## CORS

CORS is enabled for `http://localhost:3000` in development mode.

## Authentication

This is a single-user application with no authentication required.

---

**API Version:** 1.0.0
**Last Updated:** January 2026
