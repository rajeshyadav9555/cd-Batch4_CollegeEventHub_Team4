# Quick Start Guide

## ⚡ Get Started in 3 Minutes

### Prerequisites
- Node.js and npm installed
- Two terminal windows

---

## Step 1: Install Dependencies

### Terminal 1 - Backend
```bash
cd campuseventhub/backend
npm install
```

### Terminal 2 - Frontend
```bash
cd campuseventhub/frontend
npm install
```

---

## Step 2: Start Servers

### Terminal 1 - Backend (Keep Running)
```bash
npm run dev
```
✅ Server will start on http://localhost:4000

### Terminal 2 - Frontend (Keep Running)
```bash
npm run dev
```
✅ App will open on http://localhost:5173

---

## Step 3: Test the Application

### 1. Register a New Account
- Go to http://localhost:5173
- Click "Register"
- Fill in: Name, Email, Password, Role (student/organizer)
- Click "Register"

### 2. You Should Be Logged In
- See your name in top right corner
- Navbar shows your user greeting

### 3. Try Creating an Event (If organizer)
- Click "Create Event"
- Fill in event details
- Click "Create Event"

### 4. View Events
- Click "Events" to see all events
- Should see your created event

### 5. View Dashboard
- Click "My Dashboard"
- See your profile and registered events

### 6. Admin Features
- Register as admin, login, and visit /admin
- Admin can delete events

---

## ✅ What's Fixed

| Issue | Solution |
|-------|----------|
| Missing .env files | ✅ Created with proper config |
| No JWT auto-injection | ✅ Added interceptor to API service |
| No global user state | ✅ Created UserContext |
| Disconnected frontend/backend | ✅ Connected via API calls with auth |
| CORS errors | ✅ Configured backend CORS |
| Error handling missing | ✅ Added to all pages |
| Vite not configured | ✅ Added proxy & plugin configuration |

---

## 🔧 Troubleshooting

### Error: "Failed to connect to API"
```
→ Make sure backend is running on port 4000
→ Check CORS_ORIGIN in backend/.env
```

### Error: "Token required"
```
→ Login first
→ Check browser localStorage for token
```

### Error: "Database not syncing"
```
→ Verify MONGODB_URI and MONGODB_DB_NAME in backend/.env
→ Check Atlas network access and database-user permissions
```

### Error: "Cannot find module"
```
→ Run npm install again
→ Check package.json for missing dependencies
```

---

## 📁 Key Files Modified

**Backend:**
- ✅ `.env` - Configuration
- ✅ `src/app.js` - CORS setup

**Frontend:**
- ✅ `.env` - API endpoint
- ✅ `src/services/api.js` - JWT interceptor
- ✅ `src/context/UserContext.jsx` - User state
- ✅ All pages updated with error handling

---

## 🚀 You're Ready to Go!

Your CampusEventHub app is now fully connected with:
- ✅ Database (MongoDB + Mongoose)
- ✅ Authentication (JWT + BCrypt)
- ✅ Frontend-Backend connection
- ✅ Error handling
- ✅ User state management

**Happy Coding!** 🎉

