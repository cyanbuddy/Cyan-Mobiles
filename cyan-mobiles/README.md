
# Cyan Mobiles - Deployable Repo (Frontend + Server)

This repository contains a production-ready skeleton for *Cyan Mobiles* — a doorstep mobile repair and accessories service for Chennai. It includes:

- Frontend: Vite + React (simple single-page app), chatbot widget, booking UI.
- Server: Express server with endpoints:
  - POST /api/book   -> accept booking (demo)
  - GET  /api/bookings -> list bookings
  - POST /api/chat   -> proxies to OpenAI (requires OPENAI_API_KEY env var)

## Quick local run (development)

### Frontend
```bash
cd frontend
npm install
npm run dev
# visit http://localhost:5173
```

### Server
```bash
cd server
npm install
# set OPENAI_API_KEY in your environment if you want to test the chatbot proxy
export OPENAI_API_KEY="your_key_here"
node index.js
# server on http://localhost:5178
```

For production, build the frontend and serve it from the Express server or deploy frontend and server separately (recommended: Vercel for frontend, Render/Heroku/Railway for server).

## Admin link
After you deploy, the admin panel is available at `https://<YOUR_DOMAIN>/admin` (single-page link). To secure admin access, configure an environment-protected admin password or set up proper authentication (I can add OAuth or JWT integration if you want).

## OpenAI / Chatbot
The server proxies chat messages to OpenAI. On your deployment platform set the `OPENAI_API_KEY` secret. The frontend will call `/api/chat` which the server forwards to OpenAI. Replace model name with one available for your account if needed.

---

I created this bundle for you. Unzip and follow the README. If you'd like, I can also:
- Create a GitHub repo and push these files (I can't push directly from here, but I will prepare the git commands).
- Create a zipped download of the repo (I included one below).
- Provide exact Vercel/Netlify/Render deploy steps and sample environment variable settings.
- Harden the admin panel (JWT + email + password reset) and build a UI for managing bookings.

