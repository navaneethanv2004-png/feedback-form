# College Feedback System - Node.js + Express + MongoDB API

A complete RESTful API backend for the College Feedback System with authentication, role-based access control, and feedback management.

## Features

✅ **Authentication**
- JWT-based authentication
- Secure password hashing with bcryptjs
- User registration and login
- Token expiration (7 days)

✅ **User Management**
- Create users with different roles (Admin, Student, Staff)
- Activate/Deactivate users
- Get all users (Admin only)
- User profile retrieval

✅ **Feedback Management**
- Submit feedback (Students only)
- View personal feedback (Students)
- View all feedback (Staff & Admin)
- Update feedback status
- Delete feedback (Admin only)
- Feedback statistics

✅ **Role-Based Access Control**
- Students: Submit and view own feedback
- Staff: View all feedback and statistics
- Admin: Full system access

## Installation

1. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Setup environment variables**
   ```bash
   # Copy .env.example to .env
   cp .env.example .env
   
   # Edit .env with your settings
   ```

3. **Start MongoDB**
   - Make sure MongoDB is running locally on `localhost:27017`
   - Or update `MONGODB_URI` in `.env`

4. **Run the server**
   ```bash
   # Production
   npm start
   
   # Development (with auto-reload)
   npm run dev
   ```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication Routes

```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/profile         - Get user profile (protected)
GET    /api/auth/users           - Get all users (Admin only)
PUT    /api/auth/users/:id/toggle-status - Toggle user status
```

### Feedback Routes

```
POST   /api/feedback/submit      - Submit feedback (protected)
GET    /api/feedback/my-feedback - Get own feedback (protected)
GET    /api/feedback/all         - Get all feedback (Staff & Admin)
PUT    /api/feedback/:id/status  - Update feedback status
GET    /api/feedback/stats       - Get statistics
DELETE /api/feedback/:id         - Delete feedback (Admin only)
```

## Example API Usage

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "STU001",
    "name": "John Doe",
    "email": "john@college.edu",
    "password": "password123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "STU001",
    "password": "password123"
  }'
```

### Submit Feedback
```bash
curl -X POST http://localhost:5000/api/feedback/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "subject": "Great teaching",
    "category": "academic",
    "rating": 5,
    "message": "Excellent course content"
  }'
```

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/feedback-system
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
```

## Project Structure

```
02-backend/
├── models/
│   ├── User.js                 # User schema
│   └── Feedback.js             # Feedback schema
├── controllers/
│   ├── authController.js       # Authentication logic
│   └── feedbackController.js   # Feedback management logic
├── middleware/
│   └── auth.js                 # JWT authentication middleware
├── routes/
│   ├── auth.js                 # Auth endpoints
│   └── feedback.js             # Feedback endpoints
├── server.js                   # Main server file
├── package.json
├── .env.example
└── README.md
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Document Mapper)
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## Testing the API

You can use tools like:
- **Postman** - GUI tool for API testing
- **cURL** - Command-line tool
- **Insomnia** - API client

## Security Features

✅ Password hashing with bcryptjs (10 salt rounds)
✅ JWT token-based authentication
✅ Role-based access control (RBAC)
✅ Protected routes with middleware
✅ Environment variable for secrets
✅ CORS enabled for frontend integration

## Error Handling

All endpoints return proper HTTP status codes and JSON error messages:
- `200 OK` - Successful request
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing/invalid token
- `403 Forbidden` - Access denied
- `404 Not Found` - Resource not found
- `500 Server Error` - Server error

## Database Models

### User Schema
```javascript
{
  userId: String (unique),
  name: String,
  password: String (hashed),
  role: String (admin | student | staff),
  email: String (unique),
  status: String (active | inactive),
  createdAt: Date
}
```

### Feedback Schema
```javascript
{
  subject: String,
  category: String (academic | infrastructure | faculty | other),
  rating: Number (1-5),
  message: String,
  studentId: String,
  studentName: String,
  status: String (pending | reviewed | resolved),
  adminNotes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Integration

This API can be consumed by:
- React frontend ([see 03-react-vite](../03-react-vite/))
- Vue.js applications
- Angular applications
- Mobile apps
- Any HTTP client

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`

**JWT Token Error**
- Verify token is included in Authorization header
- Check token expiration
- Ensure `JWT_SECRET` matches during encoding/decoding

**CORS Error**
- CORS is enabled by default
- Modify `cors` configuration in `server.js` if needed

## License

MIT
