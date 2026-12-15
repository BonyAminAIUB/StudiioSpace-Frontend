# StudioSpace — Peer-to-Peer Creative Workspace & Production Studio Marketplace

**Live Site URL:** `https://your-studiospace-client.vercel.app` *(Update after deployment)*

**StudioSpace** is a modern, full-stack peer-to-peer marketplace built for photographers, filmmakers, podcasters, musicians, and creative teams to discover, list, and rent specialized creative workspaces and production studios by the hour.

---

## Project Overview

Finding and booking equipped creative spaces—such as cyclorama photography studios, acoustically treated podcast booths, or green-screen film stages—often involves fragmented communication and manual scheduling. **StudioSpace** solves this by connecting studio hosts directly with creators through an intuitive, dark-mode-first platform featuring instant slot conflict detection, automated PDF booking receipts, and secure studio management dashboards.

---

## Core Features

- **Curated Studio Discovery & Filtering:** Explore spaces across specialized creative categories (*Photography Studio*, *Podcast & Audio Booth*, *Film & Green Screen*, *Music Rehearsal Space*, *Art & Pottery Loft*) with real-time search, category filtering, sorting, and branded skeleton loaders.
- **Full Studio CRUD & ImgBB Media Pipeline:** Authenticated hosts can publish new studios with direct image uploads powered by **ImgBB** (alongside URL input), manage their listings in a dedicated dashboard, update details/pricing, or delete spaces with custom confirmation modals.
- **BetterAuth & HTTPOnly Cookie JWT Security:** Complete Email/Password registration (with strict password validation) and Google Social OAuth backed by MongoDB, protecting all private dashboard routes (`/add-studio`, `/my-listings`, `/my-bookings`, `/studios/edit/[id]`) and backend mutation endpoints via JWKS (`jose`) JWT verification.
- **Confirmed-Slot Double-Booking Prevention:** Server-side overlap detection checks MongoDB for existing `Confirmed` reservations on the same studio, date, and time window—preventing slot collisions (`409 Conflict`) before saving new bookings.
- **Reservation Management & Downloadable PDF Invoices:** Filter reservations by status (`All`, `Pending`, `Confirmed`, `Completed`, `Cancelled`), cancel `Pending` requests, and generate itemized **PDF Booking Receipts** on-demand via `jsPDF`.
- **Saved Studios Wishlist & Adaptive Theme:** Bookmark favorite creative spaces to a persistent MongoDB wishlist with instant heart-toggle feedback and switch seamlessly between Dark Mode and Light Mode.

---

## Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, Lucide Icons, Custom Skeleton Loaders
- **Authentication:** BetterAuth (`mongodbAdapter`, `jwt` plugin, `nextCookies`, Google OAuth 2.0)
- **Backend:** Node.js, Express.js, RESTful API Architecture
- **Database:** MongoDB (Native Node.js Driver)
- **Security & Middleware:** `jose` (JWKS JWT Verification), `cookie-parser`, CORS
- **Media & Utilities:** ImgBB Image Upload API, `jsPDF` (PDF Invoice Generation), Toast Notifications

---

## Project Structure

```text
StudioSpace/
├── StudioSpace-Full-Stack-Project/   # Next.js App Router Frontend
│   ├── src/
│   │   ├── app/                      # Public & Protected Routes (/studios, /add-studio, /my-bookings, etc.)
│   │   ├── components/               # Modular UI, Navbar, BookingModal, Skeletons & Route Guards
│   │   ├── lib/                      # BetterAuth Server & Client Configurations (auth.js, auth-client.js)
│   │   └── utils/                    # PDF Invoice Generator (generateInvoicePdf.js)
│   └── .env.local                    # Client Environment Variables
│
└── studiospace-server/               # Express.js & MongoDB Backend
    ├── index.js                      # API Endpoints, JWT Middleware & Double-Booking Logic
    ├── vercel.json                   # Serverless Deployment Configuration
    └── .env                          # Server Environment Variables
    