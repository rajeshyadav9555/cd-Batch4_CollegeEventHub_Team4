# CampusEventHub - Database & Frontend-Backend Connection Fixes

## Summary of All Changes

This document outlines all the fixes applied to connect the database and integrate the frontend with the backend API.

---

## 1. Configuration Files Created

### Backend Environment Configuration
**File:** `backend/.env` (local and ignored; create it from `.env.example`)
```
PORT=4000
NODE_ENV=development
JWT_SECRET=replace_with_a_long_random_secret
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/
MONGODB_DB_NAME=campuseventhub
CORS_ORIGIN=http://localhost:5173
```
**Purpose:** Configures backend server, MongoDB Atlas, JWT secret, and CORS settings.

### Frontend Environment Configuration
**Files:** `frontend/.env` and `frontend/.env.local`
```
VITE_API_BASE=http://localhost:4000/api
```
**Purpose:** Points frontend API calls to the backend server.

---

## 2. Backend Modifications

### Updated `src/app.js`
- Added `require('dotenv').config()` to load environment variables
- Updated CORS configuration to use `process.env.CORS_ORIGIN` instead of default
- Maintains security by controlling which origins can access the API

**Changes:**
```javascript
// Before: app.use(cors());
// After:
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
```

---

## 3. Frontend API Service Enhanced

### Updated `src/services/api.js`
Added JWT token interceptor to automatically attach authentication tokens to all API requests.

**Key Features Added:**
- ✅ Request interceptor: Automatically adds `Authorization: Bearer {token}` header
- ✅ Response interceptor: Handles 401 errors by clearing auth and redirecting to login
- ✅ Prevents manual token management in each component

```javascript
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 4. User Context Created

### New File: `src/context/UserContext.jsx`
Centralized user state management for the entire application.

**Features:**
- Global user state accessible from any component via `useUser()` hook
- Automatic persistence using localStorage
- Methods: `login()`, `logout()`
- Properties: `user`, `token`, `loading`, `isAuthenticated`

**Usage in Components:**
```javascript
const { user, token, isAuthenticated, login, logout } = useUser();
```

---

## 5. Frontend Pages Updated

### 1. **Main Entry Point** - `src/main.jsx`
- Wrapped App with `UserProvider` context
- Ensures all components can access user state

### 2. **Login Page** - `src/pages/Login.jsx`
- ✅ Uses `useUser()` hook for login
- ✅ Error handling with error messages
- ✅ Link to registration page
- ✅ Stores user in context and localStorage

### 3. **Register Page** - `src/pages/Register.jsx`
- ✅ Added role selection (student/organizer)
- ✅ Uses context for state management
- ✅ Error handling and validation
- ✅ Link back to login page

### 4. **Navigation Bar** - `src/components/NavBar.jsx`
- ✅ Shows user name when logged in
- ✅ Conditional menu items based on auth status
- ✅ Admin-only admin link
- ✅ Login/Register buttons for unauthenticated users
- ✅ Logout button with proper cleanup

### 5. **Dashboard** - `src/pages/Dashboard.jsx`
- ✅ User profile display
- ✅ Fetches user's event registrations
- ✅ Loading and error states
- ✅ Auto-redirect to login if not authenticated
- ✅ Calls correct API endpoint: `/registrations/me`

### 6. **Event List** - `src/pages/EventList.jsx`
- ✅ Added loading state
- ✅ Added error handling
- ✅ Empty state message
- ✅ Better error messages
- ✅ Safe data access with fallbacks

### 7. **Event Form** - `src/pages/EventForm.jsx`
- ✅ Authentication requirement check
- ✅ Loading states for submission
- ✅ Error handling
- ✅ Form validation
- ✅ Improved UX with disabled button during submission

### 8. **Admin Dashboard** - `src/pages/AdminDashboard.jsx`
- ✅ Admin-only access check
- ✅ Lists all events
- ✅ Delete event functionality
- ✅ Error handling
- ✅ Confirmation dialog for deletion

---

## 6. Frontend Configuration

### Updated `vite.config.js`
Added development proxy configuration to forward API calls:
```javascript
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:4000',
      changeOrigin: true,
      rewrite: (path) => path
    }
  }
}
```
**Purpose:** Routes all `/api` requests from frontend to backend during development.

### Updated `package.json`
Added missing dev dependency:
```json
"@vitejs/plugin-react": "^4.2.0"
```

---

## 7. Styling

### Created `src/styles.css`
Comprehensive stylesheet with:
- Responsive design
- Form styling
- Card/container styling
- Navigation styling
- Link and button styling
- Error/success message styling

---

## 8. Documentation

### Created `SETUP_GUIDE.md`
Comprehensive guide including:
- Project structure
- Setup instructions for both backend and frontend
- Complete API endpoint documentation
- Database connection information
- Feature list
- Testing instructions
- Common issues and solutions
- Production checklist

### Created `CHANGES_SUMMARY.md` (This File)
Documents all changes made to enable frontend-backend connection.

---

## 9. Database Connection Status

### ✅ MongoDB Atlas Connection

The application now has:
- **ODM:** Mongoose
- **Connection:** Backend connects to MongoDB before listening on port 4000
- **Models:** User, Event, Registration, Feedback, AdminLog
- **Database:** `campuseventhub` by default (configurable via `MONGODB_DB_NAME`)
- Existing SQLite data is not automatically migrated.

### Models & Relationships:
```
User (1) ─────→ (Many) Event (organizer)
User (Many) ←──→ (Many) Event (via Registration)
User (1) ─────→ (Many) Registration
Event (1) ─────→ (Many) Registration
User (1) ─────→ (Many) Feedback
Event (1) ─────→ (Many) Feedback
```

---

## 10. Authentication Flow

### Complete JWT Authentication:
1. **Registration/Login:** User provides credentials → Backend validates → Issues JWT token
2. **API Request:** Frontend auto-injects token in header via interceptor
3. **Middleware:** Backend `auth` middleware verifies token and attaches user to request
4. **Response:** Backend sends back user data or error
5. **Error Handling:** 401 errors trigger logout and redirect to login

---

## 11. CORS Configuration

✅ Backend CORS is now configured to allow:
- Origin: `http://localhost:5173` (frontend dev server)
- Credentials: Enabled for token-based auth
- Methods: GET, POST, PUT, DELETE
- Headers: Content-Type, Authorization

---

## How It Works Now

### Development Workflow:
1. **Start Backend:** `npm run dev` in `backend/` → API on port 4000
2. **Start Frontend:** `npm run dev` in `frontend/` → App on port 5173
3. **Frontend makes API call** → Request includes JWT token automatically
4. **Backend processes** → Verifies token → Performs action → Returns data
5. **Frontend receives** → Updates UI with response

### User Experience:
- Login/Register → Token stored → User stays logged in
- Navigate app → All API calls include token automatically
- Logout → Token cleared → Redirect to login
- Page refresh → User context recovers from localStorage

---

## Security Features

✅ **Implemented:**
- JWT token-based authentication
- Password hashing with bcrypt
- Token expiration (7 days)
- CORS configured
- Authorization for admin operations
- Secure token storage in localStorage
- Automatic 401 handling

⚠️ **For Production:**
- Change JWT_SECRET in .env
- Add HTTPS/TLS
- Implement rate limiting
- Add input validation and sanitization
- Add CSRF protection
- Implement token refresh mechanism
- Use secure HttpOnly cookies for tokens

---

## Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors  
- [ ] Can register a new account
- [ ] Can login with registered credentials
- [ ] JWT token appears in localStorage after login
- [ ] User name appears in navbar after login
- [ ] Can view events list
- [ ] Can create new event (as organizer)
- [ ] Created event appears in list
- [ ] Can view dashboard with registrations
- [ ] Can logout and token is cleared
- [ ] Getting redirected to login on 401 errors
- [ ] Admin can delete events
- [ ] Admin dashboard shows all events

---

## Files Modified/Created Summary

### Backend
- ✅ `.env` (NEW)
- ✅ `src/app.js` (MODIFIED)

### Frontend
- ✅ `.env` (NEW)
- ✅ `.env.local` (NEW)
- ✅ `vite.config.js` (MODIFIED)
- ✅ `package.json` (MODIFIED)
- ✅ `src/styles.css` (NEW)
- ✅ `src/main.jsx` (MODIFIED)
- ✅ `src/context/UserContext.jsx` (NEW)
- ✅ `src/pages/Login.jsx` (MODIFIED)
- ✅ `src/pages/Register.jsx` (MODIFIED)
- ✅ `src/pages/Dashboard.jsx` (MODIFIED)
- ✅ `src/pages/EventForm.jsx` (MODIFIED)
- ✅ `src/pages/EventList.jsx` (MODIFIED)
- ✅ `src/components/NavBar.jsx` (MODIFIED)
- ✅ `src/pages/AdminDashboard.jsx` (MODIFIED)

### Documentation
- ✅ `SETUP_GUIDE.md` (NEW)
- ✅ `CHANGES_SUMMARY.md` (NEW - This File)

---

## Next Steps

1. **Install Dependencies:**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Start Development Servers:**
   - Terminal 1: `cd backend && npm run dev`
   - Terminal 2: `cd frontend && npm run dev`

3. **Test the Application:**
   - Open http://localhost:5173
   - Register and login
   - Create and view events

4. **Review & Customize:**
   - Update JWT_SECRET in .env
   - Customize styling in styles.css
   - Add additional pages/features as needed

---

## Support & Debugging

If you encounter issues:

1. **Check Backend Logs:** Look for MongoDB connection errors
2. **Check Frontend Console:** Look for API errors (F12 Developer Tools)
3. **Verify CORS:** Check that CORS_ORIGIN matches your frontend URL
4. **Check Token:** Verify JWT token in localStorage after login
5. **Test API:** Use Postman or curl to test backend endpoints directly

