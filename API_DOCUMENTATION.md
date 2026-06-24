# API Documentation

## Authentication Endpoints

### POST /api/auth/login
Authenticates user with email and password
- Request: `{ email: string, password: string }`
- Response: `{ token: string, user: object }`

### POST /api/auth/logout
Logs out the current user
- Response: `{ success: boolean }`

## User Endpoints

### GET /api/users
Retrieves all users (Admin only)
- Response: `{ users: array }`

### GET /api/users/{id}
Retrieves a specific user by ID
- Response: `{ user: object }`

### POST /api/users
Creates a new user
- Request: `{ email: string, name: string, password: string }`
- Response: `{ id: string, created: boolean }`

## Post Endpoints

### GET /api/posts
Retrieves all posts with pagination
- Query: `?page=1&limit=10`
- Response: `{ posts: array, total: number }`

### POST /api/posts
Creates a new post
- Request: `{ title: string, content: string }`
- Response: `{ id: string, created_at: timestamp }`
