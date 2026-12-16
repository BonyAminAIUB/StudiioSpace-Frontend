# 🎬 StudioSpace — Creative Workspace & Production Studio Sharing Platform

StudioSpace is a peer-to-peer creative workspace marketplace where photographers, filmmakers, podcasters, musicians, and other creators can discover and book creative spaces.

The platform provides an interactive and user-friendly interface for exploring studio listings, viewing studio details, managing bookings, and hosting creative workspaces.

## 🌐 Live Website

**Live Link:** https://studiospace-client-rouge.vercel.app

---

## ✨ Key Features

- **Responsive Homepage:** Modern landing page featuring a hero slider, featured studios, categories, and additional informational sections.
- **User Authentication:** Login and registration interfaces integrated with Better Auth.
- **Google Login:** Supports authentication using Google accounts.
- **Forgot Password:** Users can request a password reset link using their registered email address.
- **Reset Password:** Token-based password reset functionality allows users to set a new password.
- **Explore Studios:** Browse available creative workspaces with category, pricing, location, and rating information.
- **Studio Details:** View detailed studio information, amenities, images, and host details.
- **Add New Studio:** User-friendly form for creating studio listings.
- **My Studio Listings:** Interface for viewing and managing personal studio listings.
- **Update Studio:** Edit existing studio information through a pre-filled form.
- **Booking System:** Interactive booking interface for reserving studio spaces.
- **My Bookings:** View and manage personal reservations.
- **Toast Notifications:** Modern success and error notifications for user interactions.
- **Loading States:** Loading indicators and skeleton UI for better user experience.
- **Custom 404 Page:** Custom not-found page with navigation back to the homepage.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.

## 🔐 Authentication Features

Authentication is integrated using Better Auth.

### 1. Registration
- User registration with name, email, photo URL, and password.
- Password validation for uppercase letters, lowercase letters, and a minimum length of six characters.
- Google authentication support.

### 2. Login
- Email and password-based login.
- Google authentication.
- Redirects users to the appropriate page after successful login.

### 3. Forgot Password
- Dedicated `/forgot-password` page.
- Users can request a password reset link using their email address.
- Integrated with `authClient.requestPasswordReset`.

### 4. Reset Password
- Dedicated `/reset-password` page.
- Retrieves the reset token from URL query parameters.
- Allows users to create a new password.
- Integrated with `authClient.resetPassword`.

## 📄 Frontend Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/studios` | Explore studios |
| `/studios/[id]` | Studio details |
| `/login` | User login |
| `/register` | User registration |
| `/forgot-password` | Request password reset |
| `/reset-password` | Reset password |
| `/add-studio` | Add a new studio |
| `/my-listings` | Manage studio listings |
| `/my-bookings` | Manage bookings |
| `/studios/edit/[id]` | Update studio information |

## 🛠️ Technology Stack

### Frontend
- Next.js (App Router)
- React.js
- JavaScript
- Tailwind CSS
- DaisyUI
- Shadcn UI / Hero UI

### Authentication
- Better Auth
- Authentication Client
- Google OAuth

### Tools & Services
- Git & GitHub
- npm
- Visual Studio Code
- Vercel

## 🔗 Backend Integration

StudioSpace follows a separate frontend and backend repository structure.

- This repository contains the client-side application.
- Backend services are maintained in a separate repository.
- The frontend communicates with backend APIs to retrieve and manage application data.
- Authentication functionality is integrated through Better Auth.

**Backend Repository:** [Add Your Backend GitHub Repository URL Here]

## ⚙️ Installation & Setup

Follow these steps to run the frontend application locally.

### 1. Clone the Repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd your-project-folder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory and add the required environment variables according to your project configuration.

```env
BETTER_AUTH_URL=
BETTER_AUTH_SECRET=
```

Add any additional frontend API configuration variables required by the application.

### 5. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

**Note:** Ensure that the separately maintained backend services are properly configured and running for API-dependent features to work.

## 🧪 Examiner Test Credentials

| Credential | Value |
|---|---|
| Email | Add Test Email |
| Password | Add Test Password |

## 📁 Project Structure

```text
src/
├── app/
│   ├── login/
│   ├── register/
│   ├── forgot-password/
│   ├── reset-password/
│   ├── studios/
│   ├── add-studio/
│   ├── my-listings/
│   ├── my-bookings/
│   ├── page.jsx
│   └── layout.jsx
│
├── components/
│
├── lib/
│   └── auth.js
│
└── ...
```

## 👨‍💻 Project Information

**Project Name:** StudioSpace

**Project Type:** Frontend Web Application

**Architecture:** Separate Frontend & Backend Repositories

**Framework:** Next.js

**Authentication:** Better Auth

**Deployment:** Vercel

---

© 2026 StudioSpace. All Rights Reserved.