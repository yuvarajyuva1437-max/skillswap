# SkillSwap AI - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Clone/Setup the Project
```bash
cd heart
npm run install-all  # Install dependencies for both frontend and backend
```

### Step 2: Set Up MongoDB
**Option A: Local MongoDB**
```bash
# Windows - Download from mongodb.com and run installer
# Or use MongoDB Community Server

mongod  # Start MongoDB server
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to backend/.env as MONGODB_URI

### Step 3: Configure Environment

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

### Step 4: Start the Application

**Option A: Run Both Servers at Once**
```bash
npm run dev  # From root directory
```

**Option B: Run Separately**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

### Step 5: Access the Application

1. Open browser to **http://localhost:3000**
2. Click "Get Started" on homepage
3. Create an account
4. Complete profile setup
5. Start finding matches!

## 🧪 Test the Application

### Create Test Users
1. Register User 1: "Alice Johnson"
   - Email: alice@example.com
   - Password: password123
   - Skills to teach: React, JavaScript
   - Skills to learn: Python

2. Register User 2: "Bob Smith"
   - Email: bob@example.com
   - Password: password123
   - Skills to teach: Python, Data Science
   - Skills to learn: React

### Test Features
1. **Login** with both accounts (separate browsers)
2. **Dashboard** - See recommended matches
3. **Send Request** - Send skill exchange request
4. **Messages** - Chat with matched partner
5. **Session Booking** - Schedule learning session
6. **Ratings** - Leave review after session

## 📁 Project Structure

```
heart/
├── backend/          # Node.js/Express API
├── frontend/         # React application
├── README.md         # Full documentation
├── package.json      # Root scripts
└── .gitignore
```

## 🔑 Default API Endpoints

| Method | Endpoint | Auth Required |
|--------|----------|---|
| POST | /api/auth/register | ❌ |
| POST | /api/auth/login | ❌ |
| GET | /api/users | ❌ |
| GET | /api/users/:id | ❌ |
| PUT | /api/users/:id | ✅ |
| GET | /api/matches/recommendations/:userId | ❌ |
| POST | /api/matches/request | ✅ |
| GET | /api/matches/requests | ✅ |
| POST | /api/sessions | ✅ |
| GET | /api/sessions | ✅ |
| POST | /api/reviews | ✅ |

## 🚨 Troubleshooting

### MongoDB Won't Connect
```bash
# Windows
mongod --version  # Check if installed

# Mac
brew install mongodb-community
brew services start mongodb-community
```

### Port Already in Use

**Backend (Port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Frontend (Port 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencies Missing
```bash
# Reinstall all dependencies
npm run install-all
```

## 📚 Available Scripts

### From Root Directory
```bash
npm run install-all    # Install all dependencies
npm run dev           # Run both frontend and backend
npm run backend       # Run only backend
npm run frontend      # Run only frontend
```

### Backend Scripts
```bash
cd backend
npm run dev    # Development mode with nodemon
npm start      # Production mode
```

### Frontend Scripts
```bash
cd frontend
npm start      # Development mode
npm run build  # Production build
```

## 🎨 UI Features

- ✅ Modern gradient design (purple/blue theme)
- ✅ Responsive Material-UI components
- ✅ Mobile-friendly layout
- ✅ Real-time chat interface
- ✅ Calendar/session booking
- ✅ Admin dashboard

## 🔐 Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ CORS enabled
- ✅ Input validation

## 📝 Next Steps

1. **Install & Run** - Follow steps 1-5 above
2. **Test Features** - Create test accounts and explore
3. **Customize** - Modify colors, add your logo, customize content
4. **Deploy** - Deploy to production when ready

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy 'build' folder to Vercel/Netlify
```

### Backend (Heroku/Railway/Render)
1. Push to GitHub
2. Connect to hosting platform
3. Set environment variables
4. Deploy

## 💡 Tips

- Use MongoDB Compass to visualize database
- Postman for API testing
- Check browser console for frontend errors
- Check terminal for backend errors

## 🤝 Support

If you run into issues:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check that CORS_ORIGIN matches your frontend URL

---

**Happy skill swapping! 🎉**
