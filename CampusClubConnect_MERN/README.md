# CampusClub Connect (MERN)

A starter full-stack college club collaboration website. Clubs from different colleges can publish events, discover clubs, and send collaboration requests.

## Stack
- MongoDB + Mongoose
- Express + Node.js REST API
- React + Vite
- React Router
- CSS

## Included
- Club directory with club categories (technical, cultural, sports, literary, photography, music, dance, social service, entrepreneurship, etc.)
- Events list
- Create event form
- Collaboration request form
- API health endpoint
- Sample data seeder
- Responsive interface

> This is an educational starter project. Authentication, roles, file uploads, email notifications, and production security are not included yet.

## Requirements
Install Node.js LTS and VS Code. Have a MongoDB database available (local MongoDB Community Server or MongoDB Atlas).

## 1. Open the project
Extract the ZIP. In VS Code choose **File → Open Folder** and select `CampusClubConnect`.

## 2. Configure MongoDB and backend
Open a terminal in VS Code:
```bash
cd server
```
Copy `.env.example` to `.env` and edit `MONGO_URI`. For local MongoDB:
```env
MONGO_URI=mongodb://127.0.0.1:27017/campusclubconnect
PORT=5000
```
Install and seed:
```bash
npm install
npm run seed
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

If using Atlas, replace `MONGO_URI` with your Atlas connection string and ensure your IP is allowed in Atlas Network Access. Keep the URI private.

## 3. Run React frontend
Open a **second** VS Code terminal:
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.

## 4. Use the website
- Browse clubs and filter by category.
- View upcoming events.
- Use **Post an event** to add an event.
- Use **Collaborate** on a club to submit a collaboration request.
- API requests are proxied by Vite to the backend at port 5000.

## Project structure
```text
CampusClubConnect/
├── server/
│   ├── models/ Club.js, Event.js, Collaboration.js
│   ├── routes/ clubs.js, events.js, collaborations.js
│   ├── seed.js
│   ├── server.js
│   └── .env.example
└── client/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── api.js
    │   └── main.jsx
    └── vite.config.js
```

## Common problems
- **MongoDB connection error:** start local MongoDB service or verify Atlas URI, password encoding, and network access.
- **Port in use:** change `PORT` in `server/.env`; update `server` target in `client/vite.config.js` if needed.
- **API not reachable:** keep backend terminal running; verify `/api/health`.
- **No sample clubs:** run `npm run seed` inside `server`.
