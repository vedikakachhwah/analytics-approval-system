# Analytics Backend

## Description
A lightweight Node.js and Express backend service that provides analytics data from a MySQL database.

## Technologies
- Node.js
- Express.js
- MySQL

## API Endpoint

GET /api/analytics/trends

## Sample Response

```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "department": "HR",
      "compliance_score": 90,
      "trend_score": 80
    }
  ]
}
```