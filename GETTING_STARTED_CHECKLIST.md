# SkillSwap AI - Getting Started Checklist

## ✅ Pre-Installation Checklist

### System Requirements
- [ ] Node.js v14 or higher installed (`node --version`)
- [ ] npm v6 or higher installed (`npm --version`)
- [ ] MongoDB (local or Atlas cloud account)
- [ ] A code editor (VS Code recommended)
- [ ] Git (optional but recommended)
- [ ] Total disk space: ~500MB for dependencies

---

## 🔧 Installation Steps

### Step 1: Install Dependencies
```bash
cd c:\Users\yuvar\OneDrive\Desktop\heart
npm run install-all
```
- [ ] Backend dependencies installed (check: `backend/node_modules` exists)
- [ ] Frontend dependencies installed (check: `frontend/node_modules` exists)

### Step 2: Set Up MongoDB

**Option A: Local MongoDB**
- [ ] MongoDB Community Server downloaded and installed
- [ ] MongoDB service running (`mongod` command)
- [ ] Connection string: `mongodb://localhost:27017/skillswap`

**Option B: MongoDB Atlas**
- [ ] Account created at https://www.mongodb.com/cloud/atlas
- [ ] Cluster created
- [ ] Connection string obtained
- [ ] Network whitelist configured (or allow all: 0.0.0.0/0)

### Step 3: Configure Environment Variables

#### Backend Configuration
- [ ] File created: `backend/.env`
- [ ] Copy from: `backend/.env.example`
- [ ] Update values:
  ```
  PORT=5000
  MONGODB_URI=mongodb://localhost:27017/skillswap
  JWT_SECRET=change_this_to_random_key
  CORS_ORIGIN=http://localhost:3000
  NODE_ENV=development
  ```

#### Frontend Configuration (Optional)
- [ ] Frontend `.env` not strictly required (uses proxy)

---

## 🚀 Running the Application

### Method 1: Run Both Servers (Recommended)
```bash
npm run dev
```
- [ ] Backend starts on http://localhost:5000
- [ ] Frontend starts on http://localhost:3000
- [ ] Both servers running without errors

### Method 2: Run Servers Separately

**Terminal 1 - Backend**
```bash
cd backend
npm run dev
```
- [ ] Backend listening on port 5000
- [ ] MongoDB connected successfully
- [ ] No errors in console

**Terminal 2 - Frontend**
```bash
cd frontend
npm start
```
- [ ] React app compiled successfully
- [ ] Browser opens to localhost:3000
- [ ] No errors in console

---

## 🧪 First-Time Testing

### Test 1: Access Application
- [ ] Home page loads at http://localhost:3000
- [ ] "Get Started" button visible
- [ ] "Login" button visible
- [ ] Navigation bar displays correctly

### Test 2: Create First Account
- [ ] Click "Get Started"
- [ ] Registration page loads
- [ ] Fill in:
  - Name: "Test User 1"
  - Email: "test1@example.com"
  - Password: "password123"
- [ ] Click "Sign Up"
- [ ] Redirected to profile setup
- [ ] Account created successfully

### Test 3: Complete Profile
- [ ] Profile setup wizard loads
- [ ] Add bio: "I love learning new skills"
- [ ] Select experience level: "Beginner"
- [ ] Add skill to teach: "Python" (Intermediate)
- [ ] Add skill to learn: "Web Design" (High priority)
- [ ] Click "Complete Profile"
- [ ] Redirected to dashboard

### Test 4: Account 2
- [ ] Open new browser/incognito window
- [ ] Register "Test User 2"
- [ ] Email: "test2@example.com"
- [ ] Password: "password123"
- [ ] Add skill: teaches "Web Design", wants "Python"
- [ ] Complete profile

### Test 5: Test Features
- [ ] Dashboard shows recommended matches
- [ ] Send skill exchange request
- [ ] Switch to other account
- [ ] See incoming request
- [ ] Accept request
- [ ] Message tab becomes available
- [ ] Send real-time messages
- [ ] Schedule session
- [ ] View session in calendar

---

## 🔍 Troubleshooting Checklist

### Issue: Port Already in Use
- [ ] Verify which app is using port 5000/3000
- [ ] Kill the process
- [ ] Restart server

### Issue: MongoDB Connection Failed
- [ ] Check MongoDB is running (`mongod`)
- [ ] Verify MongoDB URI in .env
- [ ] Verify MongoDB service status
- [ ] Check MongoDB Atlas whitelist (if using cloud)

### Issue: npm install Fails
- [ ] Delete `node_modules` folders
- [ ] Delete `package-lock.json` files
- [ ] Clear npm cache: `npm cache clean --force`
- [ ] Run `npm install` again

### Issue: React Won't Start
- [ ] Clear browser cache
- [ ] Delete `frontend/node_modules`
- [ ] Run `npm install` in frontend
- [ ] Check Node.js version compatibility

### Issue: CORS Errors
- [ ] Check CORS_ORIGIN in backend .env
- [ ] Ensure frontend URL matches CORS_ORIGIN
- [ ] Restart backend server

---

## 📝 Configuration Verification

### Backend .env Verification
```bash
cd backend
# Check that .env file exists and has correct values
cat .env
```
- [ ] PORT=5000
- [ ] MONGODB_URI=mongodb://localhost:27017/skillswap
- [ ] JWT_SECRET set to non-default value
- [ ] CORS_ORIGIN=http://localhost:3000
- [ ] NODE_ENV=development

### MongoDB Verification
```bash
# From command line
mongo  # or mongosh for newer versions
> use skillswap
> db.users.find()  # Should return empty array initially
```
- [ ] Database "skillswap" created
- [ ] Collections created on first request
- [ ] No connection errors

---

## 🎓 Feature Testing Checklist

### Authentication
- [ ] Register new user
- [ ] Login with credentials
- [ ] JWT token stored in localStorage
- [ ] Logout clears token
- [ ] Protected routes redirect to login

### Profiles
- [ ] Complete profile setup in steps
- [ ] View own profile
- [ ] View other user's profile
- [ ] Edit profile information
- [ ] Skills display correctly

### Matching
- [ ] Dashboard shows recommendations
- [ ] Compatibility scores visible
- [ ] Send skill exchange request
- [ ] Receive incoming request
- [ ] Accept/reject requests

### Messaging
- [ ] Start conversation
- [ ] Send messages in real-time
- [ ] Receive messages
- [ ] Message history visible
- [ ] Multiple conversations work

### Sessions
- [ ] Create session with matched user
- [ ] Schedule session with date/time
- [ ] View upcoming sessions
- [ ] Mark session as completed
- [ ] Calendar display works

### Ratings
- [ ] Post-session review form appears
- [ ] Submit review with ratings
- [ ] Average rating calculated
- [ ] Reviews visible on profile
- [ ] Review count updates

### Admin
- [ ] Access admin panel (requires isAdmin: true)
- [ ] View user list
- [ ] See user statistics
- [ ] Remove user functionality

---

## 📚 Documentation Review

- [ ] Read README.md for overview
- [ ] Review QUICK_START.md for setup
- [ ] Check API_DOCUMENTATION.md for endpoints
- [ ] Study SKILL_MATCHING_ALGORITHM.md
- [ ] Reference DATABASE_SCHEMA.md as needed

---

## 🚀 Deployment Preparation

### Before Deploying
- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables configured
- [ ] MongoDB Atlas account ready (if using cloud)
- [ ] Choose hosting platform

### Deployment Checklist
- [ ] Frontend build created (`npm run build`)
- [ ] Backend deployment configured
- [ ] Production environment variables set
- [ ] Database backups configured
- [ ] SSL certificates ready
- [ ] Domain configured

---

## 🎉 You're Ready!

Once all checkboxes are completed:

✅ Application is installed
✅ Database is configured
✅ Both servers are running
✅ Features are tested
✅ Ready for production

**Next Steps:**
1. Explore the application features
2. Customize branding/colors as desired
3. Add more test users
4. Deploy to production
5. Scale and iterate based on feedback

---

## 📞 Need Help?

### Quick Fixes
- Clear browser cache (Ctrl+Shift+Delete)
- Restart both servers
- Check console errors (F12)
- Recreate .env file from .env.example

### Getting Logs
```bash
# Backend logs show in terminal
# Frontend logs show in browser console (F12)
# MongoDB logs in MongoDB terminal
```

### Common Issues
See [README.md](README.md#troubleshooting) for detailed troubleshooting

---

**Good luck with SkillSwap AI! 🚀**

Mark items as you complete them. When all items are checked, your application is fully functional and ready to use!
