# Nitro Hunter

A Discord Nitro gift-code scanner built with Next.js, deployable to Vercel.

## Stack

- **Framework:** Next.js (Pages Router)
- **Sessions:** iron-session (secure, encrypted cookies)
- **Hosting target:** Vercel

## Running locally / on Replit

```bash
npm run dev
```

The app starts on port 5000 and is available in the Replit preview.

## Environment variables

| Variable | Description |
|---|---|
| `SESSION_SECRET` | At least 32-character random string used to encrypt session cookies |

Set `SESSION_SECRET` in the Replit Secrets panel (already configured). On Vercel, add it under **Project → Settings → Environment Variables**.

## Project structure

```
pages/
  index.js              Login page
  dashboard.js          Dashboard (session-protected)
  api/
    validate-token.js   POST — validates Discord token, sets session
    check-gift.js       GET  — checks a Nitro gift code
    logout.js           GET  — destroys session, redirects to /
lib/
  session.js            iron-session config
public/
  assets/
    style.css           All styles
    dashboard.js        Client-side hunt logic
  favicon.svg
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import the repo in the [Vercel dashboard](https://vercel.com/new).
3. Add `SESSION_SECRET` as an environment variable in Vercel project settings.
4. Deploy — Vercel auto-detects Next.js, no extra config needed.

## User preferences

- Keep PHP-free; Node.js / Next.js only.
- Target deployment platform: Vercel.
