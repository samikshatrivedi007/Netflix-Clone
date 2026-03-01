# 🎬 Netflix Clone

A full-stack Netflix Clone built with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB.

## 🏗️ Project Structure

```
netflix-clone/
├── client/          # React + TypeScript + Tailwind CSS (Vite)
├── server/          # Node.js + Express + TypeScript
└── shared/          # Shared TypeScript types
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (for video/image uploads)

### 1. Clone & Install

```bash
git clone <repo>
cd netflix-clone
npm run install:all
```

### 2. Configure Environment

**Server** — copy `server/.env.example` to `server/.env`:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/netflix-clone
JWT_ACCESS_SECRET=your_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

### 3. Seed Sample Data

```bash
npm run seed
```

This inserts 20 sample movies across all categories.

### 4. Start Development

```bash
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## 👤 Default Test Accounts

After seeding, register a user via the UI. To create an admin:

```bash
# Register via API directly:
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@netflix.com","password":"admin123","role":"admin"}'
```

## ✨ Features

- 🔐 JWT Auth (Access + Refresh tokens, auto-refresh)
- 🎬 Netflix-style dark UI with animations
- 🎢 Hero banner with featured movie
- 📺 Horizontal scrollable movie rows (Trending, Popular, Top Rated, Action, Comedy)
- 🎮 Full-screen video player with custom controls
- ➕ My List (add/remove)
- 📜 Watch history tracking (auto-updates every 30s)
- 🤖 Recommendations based on watch history genres
- 🎭 Hover card previews
- 👨‍💼 Admin panel (add / edit / delete movies)
- 💀 Loading skeleton UI
- 📱 Responsive design
- ☁️ Cloudinary video/image upload

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS v4, Vite |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Auth | JWT (access + refresh) + bcrypt |
| Video | Cloudinary / HTML5 video |
| State | React Context + custom hooks |

## 📡 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register |
| POST | `/api/auth/login` | — | Login |
| POST | `/api/auth/logout` | ✅ | Logout |
| POST | `/api/auth/refresh` | — | Refresh token |
| GET | `/api/auth/me` | ✅ | Current user |
| GET | `/api/movies` | ✅ | List movies |
| GET | `/api/movies/trending` | ✅ | Trending |
| GET | `/api/movies/popular` | ✅ | Popular |
| GET | `/api/movies/top-rated` | ✅ | Top rated |
| GET | `/api/movies/category/:cat` | ✅ | By category |
| GET | `/api/movies/:id` | ✅ | Single movie |
| POST | `/api/movies` | 👑 Admin | Create movie |
| PUT | `/api/movies/:id` | 👑 Admin | Update movie |
| DELETE | `/api/movies/:id` | 👑 Admin | Delete movie |
| GET | `/api/users/my-list` | ✅ | Get My List |
| POST | `/api/users/my-list` | ✅ | Add to My List |
| DELETE | `/api/users/my-list/:id` | ✅ | Remove from My List |
| GET | `/api/users/watch-history` | ✅ | Watch history |
| POST | `/api/users/watch-history` | ✅ | Record watch |
| GET | `/api/users/recommendations` | ✅ | Recommendations |
| POST | `/api/upload/image` | 👑 Admin | Upload image |
| POST | `/api/upload/video` | 👑 Admin | Upload video |
