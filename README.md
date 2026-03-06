# SkillSwap AI - Full Stack Platform

## Project Overview

SkillSwap AI is a peer-to-peer skill exchange platform where users can learn from each other without paying money. The platform uses smart matching algorithms to connect users with complementary skills.

## Features

### Core Features
✅ User Authentication (Email & Password)
✅ User Profiles with Skills & Availability
✅ Skill Matching Algorithm with Compatibility Scores
✅ Skill Exchange Requests & Management
✅ Real-time Messaging System (Socket.io)
✅ Session Booking & Calendar Integration
✅ Ratings & Reviews System
✅ Admin Dashboard

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Real-time Communication**: Socket.io
- **Validation**: express-validator

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **UI Library**: Material-UI (MUI)
- **State Management**: Context API
- **HTTP Client**: Axios
- **Real-time**: Socket.io Client
- **Styling**: Material-UI theming

## Project Structure

```
heart/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── SkillMatch.js
│   │   │   ├── Message.js
│   │   │   ├── Conversation.js
│   │   │   ├── Session.js
│   │   │   └── Review.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── matchController.js
│   │   │   ├── sessionController.js
│   │   │   └── reviewController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── matchRoutes.js
│   │   │   ├── sessionRoutes.js
│   │   │   └── reviewRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── ProtectedRoute.js
    │   ├── pages/
    │   │   ├── HomePage.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── DashboardPage.js
    │   │   ├── UserProfilePage.js
    │   │   ├── MessagesPage.js
    │   │   ├── SessionsPage.js
    │   │   ├── ProfileSetupPage.js
    │   │   ├── SettingsPage.js
    │   │   └── AdminPage.js
    │   ├── services/
    │   │   ├── api.js
    │   │   └── AuthContext.js
    │   ├── styles/
    │   │   └── index.css
    │   ├── App.js
    │   └── index.js
    ├── public/
    │   └── index.html
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js v14 or higher
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Update .env with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

5. Start MongoDB:
```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
```

6. Run the backend:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile (Protected)
- `GET /api/users/search?skill=skillName` - Search users by skill

### Skill Matching
- `GET /api/matches/recommendations/:userId` - Get match recommendations
- `POST /api/matches/request` - Send skill exchange request (Protected)
- `PUT /api/matches/:id/respond` - Respond to request (Protected)
- `GET /api/matches/requests` - Get user's requests (Protected)

### Sessions
- `POST /api/sessions` - Create session (Protected)
- `GET /api/sessions` - Get user's sessions (Protected)
- `PUT /api/sessions/:id` - Update session (Protected)

### Reviews
- `POST /api/reviews` - Create review (Protected)
- `GET /api/reviews/user/:userId` - Get user reviews

## Key Features Explained

### Smart Skill Matching Algorithm
The system calculates a compatibility score (0-100) based on:
- If user A teaches what user B wants to learn (40 points)
- Teacher's expertise level (5-20 points bonus)
- Learner's priority for the skill (5-25 points)

### Real-time Messaging
Uses Socket.io for instant messaging between matched users:
- Join conversation rooms
- Send/receive messages in real-time
- Typing indicators (can be added)

### Session Booking
Users can schedule learning sessions with matched partners:
- Set start and end times
- Add session notes
- Track session status (scheduled/completed/cancelled)

### Rating System
After each session, users can rate each other on:
- Teaching quality (1-5)
- Communication (1-5)
- Reliability (1-5)

Average ratings are displayed on user profiles.

## Running the Application

### Development Mode
Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Production Mode
1. Build frontend:
```bash
cd frontend
npm run build
```

2. Serve with backend or deploy to hosting

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key_change_this
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

### Frontend
Create `.env` file in frontend root:
```
REACT_APP_API_URL=http://localhost:5000
```

## Security Considerations

✅ Passwords hashed with bcryptjs
✅ JWT-based authentication
✅ Protected routes with authentication middleware
✅ CORS configured
✅ Input validation with express-validator

## Future Enhancements

- [ ] Google & GitHub OAuth integration
- [ ] Video call integration (Agora/Twilio)
- [ ] Payment integration for premium features
- [ ] Notifications system (email/push)
- [ ] User reputation system
- [ ] Skill endorsements
- [ ] Advanced calendar integration
- [ ] Search filters and advanced matching
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify MongoDB is accessible

### CORS Errors
- Ensure frontend URL matches CORS_ORIGIN in backend .env
- Check that both servers are running

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

## Contributing

1. Create feature branches
2. Make your changes
3. Test thoroughly
4. Submit pull requests

## License

MIT License

## Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ for the skill-sharing community**
