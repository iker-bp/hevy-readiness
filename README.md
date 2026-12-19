# Hevy Readiness

**Hevy Readiness** is an unofficial, read-only companion web app built for **Hevy Labs**. It acts as a smart fatigue and recovery traffic light: connect your Hevy account via OAuth 2.0, analyze your recent workouts (last 7 or 14 days), and instantly see which muscle groups are fresh to train today and which need rest.

> **Disclaimer:** Hevy Readiness is an unofficial companion app. It is not affiliated with, endorsed by, or sponsored by Hevy.

## Features

- **Actionable Insight ("¿Qué toca hoy?"):** Highlights the top 2–3 freshest muscle groups to train today, flags muscles that need rest, and explains why based on hours since last session and effective sets.
- **Visual Muscle Traffic Light:** Displays 10 muscle groups (Chest, Back, Shoulders, Biceps, Triceps, Quads, Hamstrings, Glutes, Calves, Core) with clear **Green (Ready)**, **Amber (Recovering)**, and **Red (Fatigued / Rest)** states, recovery bar (0–100%), effective sets, and relative time since last session.
- **Zero Setup & Fast Refresh:** Connect with Hevy in one click, toggle between **7 days** and **14 days**, and refresh data on demand.
- **Shareable Summary Card:** Export a clean PNG snapshot of your readiness traffic light (including your `username` and `profile_pic` when available) via `html-to-image`.
- **Secure Server-Side OAuth:** Authorization code exchange and token refresh happen strictly in Next.js API routes. Tokens are stored in `HttpOnly`, `SameSite=Lax` (`Secure` in production) cookies.
- **Public Demo Preview:** Visitors and judges can explore the full dashboard with sample data on the landing page before signing in.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Hevy OAuth credentials:

```env
HEVY_CLIENT_ID=
HEVY_CLIENT_SECRET=
HEVY_REDIRECT_URI=http://localhost:3000/api/auth/callback
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm start
```

Deploy directly to **Vercel** by configuring the three environment variables above and adding your production callback URL to your Hevy OAuth app settings.

## Architecture

- `lib/muscleMap.ts` — Maps common Hevy exercises (English & Spanish) to 10 muscle groups with a smart keyword fallback.
- `lib/readiness.ts` — Calculates recovery scores, traffic light statuses, effective sets, and daily recommendation.
- `lib/hevy.ts` — Server-side Hevy API client, cookie helpers, and OAuth token refresh logic.
- `app/api/auth/*` — OAuth login (with CSRF `state`), callback token exchange, and logout routes.
- `app/api/readiness/route.ts` — Authenticated endpoint that fetches recent workouts (automatically refreshing on `401`) and returns computed readiness.
