Render deployment notes:

Option A (recommended):
1. Push this repo to GitHub.
2. Create a Web Service on Render and connect to the backend folder (or repo root).
   - Build command: `npm install`
   - Start command: `npm run start`
3. In Render Dashboard -> Environment, add `MONGO_URI` and `JWT_SECRET`.
4. For frontend: either deploy `frontend/` as a Static Site on Render or serve it from backend (already served by default if in same repo).

Option B (single service):
- Serve the static frontend via Express (already configured). Deploy backend as single service and Render will serve static frontend files from `frontend/`.
