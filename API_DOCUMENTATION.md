// API Documentation - SkillSwap AI

## Authentication Endpoints

### 1. Register User
**POST** `/api/auth/register`
- No authentication required
- Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- Response: `{ success: true, token: "jwt_token", user: { id, name, email } }`

### 2. Login User
**POST** `/api/auth/login`
- No authentication required
- Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- Response: `{ success: true, token: "jwt_token", user: { id, name, email } }`

### 3. Get Current User
**GET** `/api/auth/me`
- Authentication: **Required** (Bearer token)
- Response: `{ success: true, data: { user object } }`

---

## User Endpoints

### 1. Get All Users
**GET** `/api/users`
- No authentication required
- Query params: None
- Response: `{ success: true, count: number, data: [users] }`

### 2. Get User by ID
**GET** `/api/users/:id`
- No authentication required
- Response: `{ success: true, data: { user object } }`

### 3. Search Users by Skill
**GET** `/api/users/search?skill=skillName`
- No authentication required
- Query params: `skill` (string)
- Response: `{ success: true, count: number, data: [users] }`

### 4. Update User Profile
**PUT** `/api/users/:id`
- Authentication: **Required**
- Request body:
```json
{
  "name": "John Doe",
  "bio": "Python expert",
  "profilePicture": "url",
  "skillsToTeach": [
    {
      "skillName": "Python",
      "experienceLevel": "expert",
      "description": "Teaching Python for 5 years"
    }
  ],
  "skillsToLearn": [
    {
      "skillName": "React",
      "priority": "high"
    }
  ],
  "overallExperienceLevel": "advanced",
  "availability": {
    "monday": { "start": "09:00", "end": "17:00" },
    ...
  }
}
```
- Response: `{ success: true, data: { updated user } }`

---

## Skill Matching Endpoints

### 1. Get Recommendations
**GET** `/api/matches/recommendations/:userId`
- No authentication required
- Response: 
```json
{
  "success": true,
  "count": number,
  "data": [
    {
      "user": { user object },
      "skill": "Python",
      "compatibility": 85
    }
  ]
}
```

### 2. Send Skill Request
**POST** `/api/matches/request`
- Authentication: **Required**
- Request body:
```json
{
  "recipientId": "user_id",
  "skillBeingTaught": "Python",
  "skillBeingLearned": "React",
  "message": "I would love to exchange skills"
}
```
- Response: `{ success: true, data: { skill match object } }`

### 3. Respond to Request
**PUT** `/api/matches/:id/respond`
- Authentication: **Required**
- Request body:
```json
{
  "status": "accepted" // or "rejected"
}
```
- Response: `{ success: true, data: { updated match } }`

### 4. Get User Requests
**GET** `/api/matches/requests`
- Authentication: **Required**
- Response:
```json
{
  "success": true,
  "data": {
    "received": [{ match objects }],
    "sent": [{ match objects }]
  }
}
```

---

## Session Endpoints

### 1. Create Session
**POST** `/api/sessions`
- Authentication: **Required**
- Request body:
```json
{
  "skillMatchId": "match_id",
  "startTime": "2024-03-15T10:00:00Z",
  "endTime": "2024-03-15T11:00:00Z",
  "notes": "Let's discuss advanced React patterns"
}
```
- Response: `{ success: true, data: { session object } }`

### 2. Get User Sessions
**GET** `/api/sessions`
- Authentication: **Required**
- Response: `{ success: true, data: [sessions] }`

### 3. Update Session
**PUT** `/api/sessions/:id`
- Authentication: **Required**
- Request body:
```json
{
  "status": "completed" // or "cancelled", "scheduled"
}
```
- Response: `{ success: true, data: { updated session } }`

---

## Review Endpoints

### 1. Create Review
**POST** `/api/reviews`
- Authentication: **Required**
- Request body:
```json
{
  "sessionId": "session_id",
  "revieweeId": "user_id",
  "teachingQuality": 5,
  "communication": 4,
  "reliability": 5,
  "comment": "Great teacher, highly recommend!"
}
```
- Response: `{ success: true, data: { review object } }`

### 2. Get User Reviews
**GET** `/api/reviews/user/:userId`
- No authentication required
- Response: `{ success: true, count: number, data: [reviews] }`

---

## Message Endpoints

### 1. Create/Get Conversation
**POST** `/api/messages/conversation`
- Authentication: **Required**
- Request body:
```json
{
  "otherUserId": "user_id"
}
```
- Response: `{ success: true, data: { conversation object } }`

### 2. Send Message
**POST** `/api/messages`
- Authentication: **Required**
- Request body:
```json
{
  "conversationId": "conversation_id",
  "content": "Hello! Let's discuss Python basics"
}
```
- Response: `{ success: true, data: { message object } }`

### 3. Get Conversations
**GET** `/api/messages`
- Authentication: **Required**
- Response: `{ success: true, data: [conversations] }`

### 4. Get Messages
**GET** `/api/messages/:conversationId`
- Authentication: **Required**
- Response: `{ success: true, data: [messages] }`

---

## WebSocket Events (Socket.io)

### Client to Server
- `join_conversation` - Join a conversation room
- `send_message` - Send a message to a conversation
- `leave_conversation` - Leave a conversation room

### Server to Client
- `receive_message` - Receive a message from other user

---

## Error Responses

All endpoints return standard error format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (not authorized for this action)
- `404` - Not Found
- `500` - Server Error

---

## Authentication

All protected endpoints require the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

Token is obtained from `/api/auth/register` or `/api/auth/login` and should be stored in localStorage on the client side.

---

## Rate Limits

Currently no rate limiting enabled. Consider adding for production.

---

## CORS

CORS is enabled for the frontend origin specified in `.env` (default: http://localhost:3000)
