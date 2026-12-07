# Campus Event Hub
# CampusEventHub

Full-stack starter for a campus events hub.

## Structure
- `backend/` — Express API using Mongoose + MongoDB
- `frontend/` — React (Vite) frontend

## Quick start

### Backend
1. `cd backend`
2. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`
3. `npm install`
4. `npm run dev` (or `npm start`)

API runs at `http://localhost:4000` by default

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:5173` (Vite default)

Set `VITE_API_BASE` in `.env` if backend URL differs.

## Notes
- DB: MongoDB Atlas via `MONGODB_URI`; the default database name is `campuseventhub`.
- Existing data in `backend/dev.sqlite` is not automatically copied to MongoDB.
- Authentication: JWT (see `src/middlewares/auth.js`).
- Extend validations, tests, and UI as needed.

