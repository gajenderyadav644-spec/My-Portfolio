# Portfolio Backend — Gajender Kumar

Simple Node.js + Express + MongoDB API that powers the contact form on the
portfolio frontend.

## What it does
- `POST /api/contact` — saves a message (name, email, mobile, subject, message) to MongoDB
- `GET /api/contact` — lists all saved messages (useful to check submissions)
- `GET /` — health check

## Setup
1. Install [Node.js](https://nodejs.org) (v18+) and have MongoDB available
   (either installed locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).
2. Open a terminal in this `backend` folder and install dependencies:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your values:
   ```
   cp .env.example .env
   ```
4. Start the server:
   ```
   npm start
   ```
   or, for auto-restart during development:
   ```
   npm run dev
   ```
5. You should see:
   ```
   MongoDB connected
   Server running on http://localhost:5000
   ```

## Connecting the frontend
In `portfolio/js/script.js`, the `API_BASE` constant points to
`http://localhost:5000` by default. Once you deploy this backend (Render,
Railway, Cyclic, etc.), update `API_BASE` to your deployed URL, and add that
same URL to `CLIENT_ORIGIN` in your `.env` so CORS allows it.

## Folder structure
```
backend/
├── server.js          → app entry point
├── routes/
│   └── contact.js      → /api/contact endpoints
├── models/
│   └── Message.js       → Mongoose schema for a contact message
├── package.json
├── .env.example
└── README.md
```
