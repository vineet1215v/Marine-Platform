# Backend API Endpoints Scripts for Frontend Integration

This document lists the backend API endpoints available for integration with the existing frontend components. Use these endpoints to connect frontend UI actions with backend data and authentication.

## Authentication

### Register User
- **URL:** POST /api/register
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "userpassword",
    "role": "researcher" // or policymaker, conservationist, admin
  }
  ```
- **Response:** 201 Created or error message

### Login User
- **URL:** POST /api/login
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "userpassword"
  }
  ```
- **Response:** JSON with JWT token and user info
  ```json
  {
    "token": "jwt-token-string",
    "user": {
      "id": "user-id",
      "email": "user@example.com",
      "role": "researcher"
    }
  }
  ```

### Logout User
- **URL:** POST /api/logout
- **Headers:** Authorization: Bearer <token>
- **Response:** Logout confirmation message

## Data Endpoints

All data endpoints require Authorization header with Bearer token.

### OBIS Table

- **Get all OBIS data**
  - GET /api/obis
  - Response: Array of OBIS records

- **Create OBIS record**
  - POST /api/obis
  - Body: JSON object with OBIS fields
  - Response: Created record

- **Update OBIS record**
  - PUT /api/obis/:id
  - Body: JSON object with updated fields
  - Response: Updated record

- **Delete OBIS record**
  - DELETE /api/obis/:id
  - Response: Deletion confirmation

### Marine Species Table

- **Get all marine species**
  - GET /api/marine_species

- **Create marine species record**
  - POST /api/marine_species

- **Update marine species record**
  - PUT /api/marine_species/:id

- **Delete marine species record**
  - DELETE /api/marine_species/:id

### eDNA Table

- **Get all eDNA data**
  - GET /api/edna

- **Create eDNA record**
  - POST /api/edna

- **Update eDNA record**
  - PUT /api/edna/:id

- **Delete eDNA record**
  - DELETE /api/edna/:id

## Notes

- Include the JWT token in the Authorization header for all protected endpoints:
  ```
  Authorization: Bearer <token>
  ```
- Use JSON content type for request bodies.
- Handle error responses appropriately in the frontend.

This script document can be used as a reference for frontend developers to connect UI components with backend APIs.
