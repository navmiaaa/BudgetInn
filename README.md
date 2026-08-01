# BudgetInn — Run & Development

This repository contains a small React + Vite frontend (App.jsx) and a minimal Express server to provide the endpoints the frontend expects.

What I added
- `server.js` — Express server with simple in-memory endpoints:
  - `GET /api/listings` — returns mock listings used by the frontend
  - `POST /api/bookings` — accepts booking payloads and returns a success response
  - `POST /api/listings` — helper to add a listing (optional)
  - `GET /api/health` — simple health check
- `.gitignore` — ignores node_modules, dist, env files, and logs
- `README.md` — this file (you are reading it)

Run locally (development)

1. Install dependencies

```bash
npm install
```

2. Run the frontend dev server (Vite)

```bash
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173). The frontend will run in dev mode and the code will call the local API endpoints if you run the server.

Run the API server (development)

In a separate terminal run:

```bash
node server.js
```

This starts the Express server on port 3000 by default. You can set `PORT` to override.

Run in production (build + serve)

1. Build the frontend

```bash
npm run build
```

2. Start the server which serves the `dist` folder

```bash
npm start
```

The Express server will serve the static build and provide the API endpoints.

Notes
- The server uses an in-memory store for listings and bookings. This is intended for local development only. When you restart the server data is lost.
- The frontend will try to POST to `/api/bookings` when publishing a listing or confirming a booking; the server accepts these requests and returns a simple success JSON.
- If you plan to deploy, consider using a database (Postgres, Supabase) and add persistent storage and authentication.

If you want, I can also:
- Add a simple script to run both the Vite dev server and the Express server concurrently.
- Create a small `Procfile` / or deployment config for platforms like Heroku, Vercel, or Fly.io.
