# CampusEventHub Setup & Connection Guide

## Project Structure
```
campuseventhub/
├── backend/          # Node.js/Express API server
├── frontend/         # React + Vite frontend
└── README.md        # Project info
```

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and set the MongoDB Atlas URI:
```
PORT=4000
NODE_ENV=development
JWT_SECRET=replace_with_a_long_random_secret
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/
MONGODB_DB_NAME=campuseventhub
CORS_ORIGIN=http://localhost:5173
```

### 3. Start Backend Server
```bash
npm run dev
```
The API will run on `http://localhost:4000`

---

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
The local API base is:
```
VITE_API_BASE=/api
```

### 3. Start Frontend Development Server
```bash
npm run dev
```
The app will run on `http://localhost:5173`

---

## API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - Login user

### Events
- **GET** `/api/events` - Get all events
- **GET** `/api/events/:id` - Get event details
- **POST** `/api/events` - Create event (requires auth)
- **PUT** `/api/events/:id` - Update event (requires auth, admin/organizer only)
- **DELETE** `/api/events/:id` - Delete event (requires auth, admin/organizer only)

### Registrations
- **POST** `/api/registrations` - Register for event (requires auth)
- **GET** `/api/registrations/me` - Get my registrations (requires auth)

### Feedback
- **POST** `/api/feedback` - Leave feedback (requires auth)
- **GET** `/api/feedback/event/:eventId` - Get event feedback

---

## Database Connection

The application uses **MongoDB** with **Mongoose**. The backend connects to the database named by `MONGODB_DB_NAME` before it starts listening.

Existing data in `backend/dev.sqlite` is left untouched and is not automatically migrated.

### Models
- **User** - User accounts (student, organizer, admin)
- **Event** - Events created by organizers
- **Registration** - User event registrations
- **Feedback** - Event feedback/ratings
- **AdminLog** - Admin action logs

---

## Frontend-Backend Connection Features

✅ **Automatic JWT Token Injection**
- JWT token automatically added to all API requests via interceptor
- Stored in localStorage

✅ **User Context Management**
- Global user state across the app
- Persistent login on page refresh

✅ **Error Handling**
- All pages have error handling
- 401 errors automatically redirect to login

✅ **CORS Configuration**
- Backend allows requests from frontend
- Credentials support enabled

✅ **Development Proxy**
- Vite dev server proxies `/api` requests to backend
- No CORS issues in development

---

## Common Issues & Solutions

### Issue: "Cannot POST /api/auth/login"
**Solution:** Ensure backend is running on port 4000 and CORS_ORIGIN is set correctly

### Issue: "Token required" errors
**Solution:** Login first. Token is automatically injected in subsequent requests

### Issue: MongoDB connection fails
**Solution:** Verify `MONGODB_URI` and `MONGODB_DB_NAME` in `backend/.env`, then check Atlas network access and database-user permissions.

### Issue: CORS errors
**Solution:** Check CORS_ORIGIN in backend/.env matches frontend URL

---

## Features Implemented

### Authentication
- ✅ User registration with roles (student/organizer)
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Auto logout on token expiration

### Events
- ✅ Create/read/update/delete events
- ✅ Event organizer tracking
- ✅ Event capacity management
- ✅ Admin can delete any event

### User Dashboard
- ✅ View user profile
- ✅ View registered events
- ✅ Create new events (organizers)

### Admin Features
- ✅ View all events
- ✅ Delete events
- ✅ Admin-only dashboard access

### Navigation
- ✅ Responsive navbar
- ✅ User greeting
- ✅ Logout button
- ✅ Conditional menu based on auth status

---

## Testing the Connection

### Test Registration & Login
1. Go to http://localhost:5173
2. Click "Register"
3. Fill in name, email, password, and role
4. Click "Register"
5. Should be redirected to dashboard

### Test Event Creation
1. Login as organizer
2. Click "Create Event"
3. Fill in event details
4. Click "Create Event"
5. Event should appear in Events list

### Test Event List
1. Go to Events page
2. Should see all created events
3. Shows organizer name for each event

---

## Production Checklist

Before deploying, update:
- [ ] JWT_SECRET in .env
- [ ] MONGODB_URI and MONGODB_DB_NAME for production
- [ ] CORS_ORIGIN to production frontend URL
- [ ] NODE_ENV=production
- [ ] Add API rate limiting
- [ ] Add input validation
- [ ] Add logging system
- [ ] Add error monitoring (Sentry, etc.)

