# MyForum App

A MERN-stack discussion board — Vite + React + MUI frontend, Express + MongoDB backend with JWT (httpOnly cookie) authentication.

## Structure

```
ForumApp/
├── client/   # Vite + React + Material UI
└── server/   # Express + Mongoose (auth API)
```

## Features

- Landing, Home feed, Explore, Bookmarks, Notifications, Profile, Post detail
- New Post & Filter modals, Profile Settings dialog
- Authentication: signup, login, logout, forgot/reset password (custom JWT, bcrypt, httpOnly cookie)
- Protected routes; persistent top navbar + sidebar app shell

## Getting started

### Backend
```bash
cd server
npm install
cp .env.example .env   # then fill in MONGO_URI + JWT_SECRET
npm run dev            # http://localhost:5000
```

### Frontend
```bash
cd client
npm install
npm run dev            # http://localhost:5173
```

Requires a MongoDB instance (local `mongod` or a MongoDB Atlas URI in `server/.env`).
