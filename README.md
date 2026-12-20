# Crumbl Cookie Spoiler

Source code for [crumblcookiespoiler.com](https://crumblcookiespoiler.com), an independent fan site with weekly Crumbl Cookies flavor spoilers, reviews and rankings. Not affiliated with Crumbl Cookies.

## Stack

- Next.js (App Router) + React
- Hosted on Hostinger (Node.js web app), auto-deployed on every push to `main`
- Cloudflare in front for DNS, SSL (Full strict) and security

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Keep `next build --webpack` as the build script: Hostinger's build server can't run Turbopack.
