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

Deploy the backend from `backend/` with `npm install` and `npm start`. Configure:

- `MONGODB_URI` and optionally `MONGODB_DB_NAME`
- `JWT_SECRET` as a unique, randomly generated secret (do not use the example value)
- `CORS_ORIGIN` as the exact deployed frontend origin
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, and `EMAIL_PASS` for account verification and password resets

The backend rejects production startup if `JWT_SECRET` or `CORS_ORIGIN` is missing. Registration, email verification resend, and password reset also require a working email service.
SMS delivery is not implemented; phone-code resend requests return a service-unavailable response.

Build the frontend with `npm run build`. For a separately hosted API, set `VITE_API_BASE` to the backend URL ending in `/api` (for example, `https://<backend-host>/api`) before building and redeploying the frontend. Allow the backend host's outbound IP ranges in the MongoDB Atlas network access list; do not commit `.env` files or database credentials.

### Deploy the frontend to Vercel

1. Import this GitHub repository into Vercel.
2. Set the project root directory to `campuseventhub/frontend` and the framework preset to **Vite**.
3. Use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory.
4. Add `VITE_API_BASE` in the Vercel project's Production environment, set to the backend URL ending in `/api` (for example, `https://<render-service>.onrender.com/api`). Add it to Preview too if you use preview deployments.
5. Deploy or redeploy after saving the environment variable. The frontend's `vercel.json` rewrite keeps React Router deep links working.

For this repository, host the Express API as a separate Render service: it starts through `src/server.js` and is not currently configured as a Vercel Function. Set the API's `CORS_ORIGIN` to the exact Vercel frontend origin. Connecting a Vercel-hosted API to Atlas may require Vercel static outbound IPs or a broader Atlas allowlist; do not allow all IPs for a production database.

## Notes
- DB: MongoDB Atlas via `MONGODB_URI`; the default database name is `campuseventhub`.
- Existing data in `backend/dev.sqlite` is not automatically copied to MongoDB.
- Authentication: JWT (see `src/middlewares/auth.js`).
- Extend validations, tests, and UI as needed.

