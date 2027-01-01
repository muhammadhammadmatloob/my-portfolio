# Hammad — Personal Digital Universe Portfolio

Hammad is a premium cosmic full-stack portfolio for **Muhammad Hammad Matloob**.
It combines a React/Vite frontend, an Express REST API, MongoDB/Mongoose data,
JWT-protected admin tools, dynamic portfolio content, contact messages,
visitor analytics and project screenshot uploads.

Verified content is seeded. Recent Projects starts with **ResumeForge**,
**FlightForge**, **Hammad** and the final-year project
**Object Scanner & Text Reader**, plus a “New Mission Coming Soon” card
for future work.

## Tech stack

- React, Vite, React Router, Tailwind CSS, Framer Motion, Lucide icons
- Node.js, Express, REST API
- MongoDB Atlas or local MongoDB, Mongoose
- JWT authentication, bcrypt password hashing, role checks
- Multer image uploads, Zod validation, Helmet, CORS, rate limiting

## Project structure

```text
hammadspace/
├── client/
│   ├── public/Muhammad-Hammad-Matloob-CV.pdf
│   └── src/
│       ├── components/      Navbar, astronaut illustration, project cards
│       ├── context/         Dark/light theme
│       ├── data/            Verified CV fallback content
│       ├── pages/           Home portfolio and Admin dashboard
│       └── services/        API client
├── server/
│   └── src/
│       ├── config/          Environment and MongoDB connection
│       ├── controllers/     Auth, portfolio and admin logic
│       ├── data/            Verified seed content
│       ├── middleware/      JWT auth, roles and errors
│       ├── models/          Mongoose models
│       ├── routes/          REST API routes
│       ├── app.js
│       ├── server.js
│       └── seed.js
├── docker-compose.yml       Local MongoDB
└── .env.example
```

## Local setup

Requirements: Node.js 18+ and either Docker, local MongoDB, or MongoDB Atlas.

### 1. Install dependencies

```bash
npm install
npm run install:all
```

Commit the generated `package-lock.json` files so versions stay consistent.

### 2. Start MongoDB

With Docker:

```bash
docker compose up -d
```

Or create a free MongoDB Atlas cluster and use its connection string below.

### 3. Configure the backend

Copy `.env.example` to `server/.env` and replace every placeholder:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/hammadspace
JWT_SECRET=use_a_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
ADMIN_NAME=Muhammad Hammad Matloob
ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD=use_a_strong_password
```

Never commit `server/.env` or real admin credentials.

### 4. Seed verified content and the admin account

```bash
npm run seed
```

The seed creates/updates the admin user from environment variables and loads
the verified profile, skills, three recent projects, experience, education and services.
It does not invent projects, clients, statistics or social profiles.

### 5. Run the full stack

```bash
npm run dev
```

- Portfolio: `http://localhost:5173`
- Admin: `http://localhost:5173/admin`
- API health: `http://localhost:5000/api/health`

## Admin dashboard

After signing in, the admin can:

- View project, skill, blog, message and visitor analytics
- Add, edit and delete projects
- Upload project screenshots
- Manage skills, experience and education
- Create and publish blog posts
- Read contact messages and mark them read/unread
- Update profile content and social links

Public pages read updated content from MongoDB. If the API is temporarily
unavailable, the frontend falls back to the verified CV content bundled in
`client/src/data/portfolio.js`.

## Adding a future project

1. Open `/admin` and sign in.
2. Open **Projects** and choose **Add new**.
3. Enter the verified title, category, description and technologies.
4. Upload a real screenshot.
5. Add live demo and GitHub URLs only when they exist.
6. Save. The project appears automatically in **Space Missions**.

## API overview

Public:

- `GET /api/health`
- `GET /api/portfolio`
- `POST /api/contact`
- `POST /api/analytics/visit`

Auth/admin:

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/admin/stats`
- `GET|POST /api/admin/:resource`
- `PUT|DELETE /api/admin/:resource/:id`
- `POST /api/admin/upload`

Resources: `projects`, `skills`, `experience`, `education`, `services`,
`blog`, `messages`, `content`.

## Production deployment

Suggested split:

- Frontend: Vercel or Netlify, root directory `client`
- Backend: Render, Railway or a VPS, root directory `server`
- Database: MongoDB Atlas

Production environment:

- Set `CLIENT_URL` to the deployed frontend origin.
- Set a strong `JWT_SECRET` of at least 32 characters.
- Set `VITE_API_URL=https://your-api.example.com/api` for the frontend build.
- React Router deep links (for example refreshing `/admin`) are already
  handled: `client/vercel.json` covers Vercel and `client/public/_redirects`
  covers Netlify, so no extra host rewrite setup is needed on those hosts.
- Link previews use `client/public/og-image.jpg` (1200×630) via the Open
  Graph and Twitter meta tags in `client/index.html`. After the final domain
  is known, change `og:image`/`twitter:image` to the absolute
  `https://your-domain/og-image.jpg` URL for the widest scraper support.
- Use persistent object storage for uploads on hosts with ephemeral disks;
  local `server/uploads` is suitable for local/VPS deployments.

## Verification

```bash
npm run build
npm run check --prefix server
```

Then start MongoDB, run the seed, start the app and check `/api/health`,
the homepage, contact form and `/admin` login.
