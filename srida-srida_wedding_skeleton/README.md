# Srida — Wedding Organiser (Skeleton)

Created: 2025-10-30

This is a lightweight, ready-to-run ME*N-style skeleton (Express + MongoDB + static Elegant frontend) for **Srida**. It is designed as a solid starting point you can extend into a full MEAN app (replace the static frontend with Angular later).

## What's included
- backend/ (Node.js + Express + Mongoose)
- frontend/ (Elegant wedding-themed static site + simple JS to call API)

## Quick start (local)
1. Start MongoDB (or use Atlas). Set MONGO_URI in `backend/.env` (or create a `.env` file using `.env.example`).
2. Install backend dependencies:

```bash
cd backend
npm install
npm run dev
```

3. The backend runs on port 5000 by default. Open `frontend/index.html` in a browser (or serve it via a static server).

## Deploy to Render (recommended)
- Deploy `backend/` as a Web Service (Node) and set environment variables in Render dashboard.
- For frontend, you can deploy `frontend/` as a Static Site on Render, or serve the built frontend from backend `public/`.

---

Feel free to customize: replace `frontend/` with an Angular project later (build output -> `backend/public/`), add JWT auth, file uploads, and themed styles.


## Added features
- JWT auth middleware (`backend/src/middleware/auth.js`).
- Protected event creation: POST `/api/events` requires Bearer token; organizer is set from token.
- Image upload for events: POST `/api/events/:id/upload` (multipart form-data, field `image`) — stored in `/uploads` and served at `/uploads/<filename>`.

## Quick test
1. Register a user: `POST /api/users/register` with `{name,email,password}` — you'll receive a token.
2. Create event: `POST /api/events` with Authorization header `Bearer <token>` and JSON body `{title, date, venue}`.
3. Upload image: `POST /api/events/:id/upload` with form-data key `image` and the file (include Bearer token).
