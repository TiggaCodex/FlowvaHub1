# FlowvaHub – Productivity & Rewards Platform

FlowvaHub is a modern productivity hub that allows users to organize digital tools, track subscriptions, and earn rewards for consistent engagement.

##  Live Demo
https://flowvahub.vercel.app

## 🛠 Tech Stack
- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS + Framer Motion
- **Backend & Auth:** Supabase
- **Deployment:** Vercel

##  Features
- Modern landing page with animations
- Email/password authentication via Supabase
- Signup & login flows
- Reward-focused UX (homepage reward hub preview)
- Responsive design
- Clean component architecture

##  Setup Instructions

### 1. Clone repository
```bash
git clone https://github.com/YOUR_USERNAME/flowvahub.git
cd flowvahub

Install Dependencies
npm install

Configure environment variables
Create a .env file:
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key

Architecture Overview

Components are grouped by domain (home, ui, dashboard)

Supabase handles authentication and database directly

Global auth state managed via React Context

Clean separation of UI and business logic

 Assumptions & Trade-offs

Reward hub on homepage is public preview (no auth required)

Email confirmation enabled via Supabase

Focus was on frontend UX and Supabase integration rather than complex backend logic

Points logic kept minimal for clarity and extensibility

 Future Improvements

Full rewards redemption flow

Tool discovery & reviews

Subscription tracking logic

Admin dashboard