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

## Production deployment

For a long-running backend host such as Render, deploy from `backend/` with `npm install` and `npm start`. Configure:

- `MONGODB_URI` and optionally `MONGODB_DB_NAME`
- `JWT_SECRET` as a unique, randomly generated secret (do not use the example value)
- `CORS_ORIGIN` as the exact deployed frontend origin
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, and `EMAIL_PASS` for account verification and password resets

The backend rejects production startup if `JWT_SECRET` or `CORS_ORIGIN` is missing. Registration, email verification resend, and password reset also require a working email service.
SMS delivery is not implemented; phone-code resend requests return a service-unavailable response.

Build the frontend with `npm run build`. For a separately hosted API, set `VITE_API_BASE` to the backend URL ending in `/api` (for example, `https://<backend-host>/api`) before building and redeploying the frontend. Allow the backend host's outbound IP ranges in the MongoDB Atlas network access list; do not commit `.env` files or database credentials.

### Deploy both projects to Vercel

Create two Vercel projects from this same GitHub repository:

1. **Frontend project:** Set the root directory to `campuseventhub/frontend`, framework preset to **Vite**, build command to `npm run build`, and output directory to `dist`. Set `VITE_API_BASE` to the backend project's URL ending in `/api`. The included `vercel.json` keeps React Router deep links working.
2. **Backend project:** Set the root directory to `campuseventhub/backend` and use Vercel's **Express** framework support. The app is exported from `src/app.js`; don't set `npm start` as a Vercel start command.
3. Configure the backend project's environment variables: `MONGODB_URI`, `MONGODB_DB_NAME`, a unique `JWT_SECRET`, `CORS_ORIGIN` set to the exact frontend origin, and SMTP settings for email verification and password resets.
4. Deploy both projects. If the assigned domains change, update `CORS_ORIGIN` and `VITE_API_BASE`, then redeploy both.

Vercel-hosted functions need a stable outbound IP to connect securely to an IP-restricted Atlas cluster. Vercel Static IPs are available on Pro and Enterprise plans; enable them for the backend project and add their addresses to Atlas. If you don't have Static IPs, keep the API on a host with known outbound IPs, such as Render. Don't use `0.0.0.0/0` for a production Atlas database.

## Notes
- DB: MongoDB Atlas via `MONGODB_URI`; the default database name is `campuseventhub`.
- Existing data in `backend/dev.sqlite` is not automatically copied to MongoDB.
- Authentication: JWT (see `src/middlewares/auth.js`).
- Extend validations, tests, and UI as needed.

