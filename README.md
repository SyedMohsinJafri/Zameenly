# Zameenly

A real estate discovery and property management platform for Pakistan, built with React, Vite, Express and MongoDB.

## Existing project inspection

The provided project directory was empty at the start of this work. The application was created as a fresh frontend and backend rather than replacing existing files.

## Features

- Responsive homepage, property discovery, filters, sorting and pagination.
- Property details, image gallery, agent information and stored inquiry forms.
- Customer registration/login with hashed passwords and HTTP-only JWT cookies.
- Saved properties, agent listing submission and approval workflow.
- Admin overview, approval/rejection, user activation, listing feature controls and inquiry review.
- Multi-image upload API with Cloudinary support and local development storage.
- MongoDB models and indexes for users, properties, inquiries and contact messages.
- Contact form stored in MongoDB, loading/empty/error states, responsive navigation.

## Technology

React 18, Vite, React Router, Axios, Lucide, vanilla CSS, Node.js, Express, Mongoose, MongoDB, JWT, bcrypt, Helmet, CORS, rate limiting, Multer and Cloudinary.

## Requirements

- Node.js 20 or later
- MongoDB Community Server locally or a MongoDB Atlas connection

## Setup

1. Copy `backend/.env.example` to `backend/.env` and set a long random `JWT_SECRET`.
2. Set `MONGODB_URI` to `mongodb://127.0.0.1:27017/real_estate_platform` for a local database, or your Atlas connection string.
3. In MongoDB Compass, connect to `mongodb://127.0.0.1:27017`; the application creates the database and collections when it first writes data.
4. Install packages from the repository root with `npm install`, then `npm --prefix backend install` and `npm --prefix frontend install`.
5. Run both apps with `npm run dev`. The Vite website uses `http://localhost:5173`; the API uses `http://localhost:5000`.

PowerShell users can run `npm.cmd` if script execution prevents `npm` from starting.

## Environment settings

Backend settings are in `backend/.env.example`. Keep the real `.env` private. `CLIENT_URL` must match the frontend origin. `VITE_API_URL` can be set in `frontend/.env.local` for a deployed API, for example `VITE_API_URL=https://your-api.example.com/api`.

Cloudinary variables are optional for development. Without them, uploaded photos are saved to `backend/uploads` and served by the API. The agent form uploads multiple photos, shows previews and supports removing a photo before submission. Configure all three Cloudinary values for hosted deployments because local disk storage is not durable on most hosting services.

## Demo data and accounts

Seed demo data only in a development database:

1. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `DEMO_PASSWORD` in `backend/.env`.
2. Run `npm --prefix backend run seed`.
3. Sign in using the configured admin email/password. The three sample agent accounts use `DEMO_PASSWORD` and the emails `hello.ayesha@example.com`, `hamza.malik@example.com`, and `sara.ahmed@example.com`.

The seeder refuses `NODE_ENV=production`; choose private, local-only passwords and never reuse a real account password.

## API overview

- `/api/auth` registration, login, logout and current-user session.
- `/api/properties` public search, details, create, edit and delete.
- `/api/uploads` protected multi-image uploads.
- `/api/agents` agent directory and public profile lookup.
- `/api/inquiries` inquiry creation and account/agent inbox.
- `/api/wishlist` saved properties.
- `/api/admin` protected overview, moderation, people and inquiry endpoints.
- `/api/contact` contact messages; `/api/health` database status.

Property search supports city, area, sale/rent, type, price range, bedrooms, bathrooms, area range, sorting and pagination. All listing search results are read from MongoDB and only approved listings are public.

## Deployment

- Frontend: build `frontend` with `npm run build`; deploy `frontend/dist` to Vercel. Set `VITE_API_URL` to the deployed backend API URL.
- Backend: deploy the `backend` Node service to Render or another Node host; set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and Cloudinary credentials there. The frontend and API must share a site (for example `www.example.com` and `api.example.com`) or be joined by a same-origin reverse proxy: auth uses an HTTP-only `SameSite=Lax` cookie, which will not work reliably across unrelated default Vercel and Render domains.
- Database: use MongoDB Atlas for hosted deployments and allow network access only as required by the host.

## Before public launch

- Replace the seeded sample homes and agents with verified listings, locations, prices, agent details, and licensed images. The sample data is fictional and must stay in a development database.
- Use a separate MongoDB Atlas database for production and create the first admin account through a private, controlled process. Never copy local demo credentials into hosting.
- Set a long random `JWT_SECRET`, exact frontend `CLIENT_URL`, and Cloudinary credentials in the host secret manager.
- Keep the frontend and API same-site or use a same-origin proxy so browser sessions work.
- Add real privacy and terms pages, account recovery/email delivery, newsletter delivery/unsubscribe, and a monitored support contact before collecting public user data.
- Run automated tests and a dependency audit in an environment that can reach the package registry, then review desktop and mobile layouts on the hosted preview.
## Project structure

```text
backend/       Express API, Mongoose models, routes, middleware, seed script
frontend/      Vite React client and responsive design system
README.md      Setup, API and deployment notes
```

## Screenshots

Add screenshots of the homepage, property search, agent dashboard and admin review screens here after running the app with seeded data.

## Current scope notes

Several extended features still need work before calling the platform complete: password reset and email delivery, OAuth, reviews and category/location administration screens, customer recently viewed screens, chart visualizations, inquiry follow-up tools, and website content/settings screens. The corresponding review, category, location, newsletter, recently viewed and analytics APIs/data models are present, but several have no finished dashboard UI. Newsletter signup stores addresses but does not send email.

Local verification on December 4, 2026: the frontend production build passed; backend JavaScript syntax checks passed; MongoDB and the API connected; property search, property details, agents, contact, sign-in and the protected admin overview were manually checked in the browser. The local database contains demo listings only; verify every city, neighbourhood, agent and image against real listing data before using them publicly. Production hosting, Cloudinary storage, cross-site login behavior, automated tests, and mobile screen widths have not been verified. `npm audit` could not reach the npm registry from this environment, so dependency advisories remain unchecked.
