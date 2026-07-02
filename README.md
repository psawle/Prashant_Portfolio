# Prashant Sawle - Premium 2026 Portfolio

Modern, production-ready portfolio built with Next.js App Router + TypeScript, premium animation stack, and an Express + MongoDB backend for contact/newsletter management.

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP, shadcn-style UI components
- Backend: Node.js, Express, MongoDB, Zod
- Deployment: Vercel (frontend), Render/Railway (backend)

## Features

- Dark-first premium design with gradients, glass cards, and responsive layout
- Hero, about, experience timeline, project case studies, skills, trust, and contact sections
- Contact form integration via backend API
- Newsletter signup endpoint
- Optional admin APIs (token-protected) for lead management
- SEO metadata + OpenGraph + JSON-LD
- Accessibility-focused semantic structure and keyboard-friendly controls

## Folder Structure

```text
/src/app
/src/components
/src/lib
/src/hooks
/src/styles
/public
/server
/models
/controllers
/routes
```

## Environment Variables

Frontend (`.env.local`):

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Backend (`server/.env`):

```bash
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/
CORS_ORIGIN=http://localhost:3000
ADMIN_TOKEN=change-me
```

## Local Development

1. Install root dependencies:

```bash
npm install
```

2. Install backend dependencies:

```bash
cd server && npm install
```

3. Create env files:

- Copy `.env.example` -> `.env.local`
- Copy `server/.env.example` -> `server/.env`

4. Run frontend + backend together:

```bash
npm run dev:full
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:4000`

## API Endpoints

- `POST /api/contact` - Save contact lead
- `POST /api/subscribe` - Save newsletter subscriber
- `GET /api/admin/contacts` - List leads (requires `x-admin-token`)
- `PATCH /api/admin/contacts/:id/read` - Mark lead read/unread
- `DELETE /api/admin/contacts/:id` - Delete lead
- `GET /api/health` - Health check

## Deployment

### Frontend (Vercel)

1. Import repository into Vercel.
2. Set environment variable:
   - `NEXT_PUBLIC_API_URL=https://<your-backend-domain>`
3. Deploy.

### Backend (Render or Railway)

1. Create a new service from `server/`.
2. Build command: `npm run build`
3. Start command: `npm run start`
4. Add environment variables from `server/.env.example`.
5. Whitelist frontend domain in `CORS_ORIGIN`.

## Notes

- Replace `public/resume/prashant-sawle-resume.pdf` with your final resume file.
- Update project links (Live Demo / Case Study / GitHub) in `src/components/portfolio-page.tsx`.
