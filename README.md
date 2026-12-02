# FLOW AUTO DETAILING — Next.js site
```
npm install && npm run dev      # http://localhost:3000
```
- Business info, ES/EN copy, portfolio and service photos: `lib/data.ts` (add images/videos to `public/`, then edit `WORK` / `SERVICES`).
- Official logo in loader/header: edit `components/Loader.tsx` and `Wordmark` in `components/ui.tsx`. Footer uses `public/images/logo.png`.
- Enquiry form: copy `.env.example` to `.env.local` and set Resend keys. Without them the form shows an error and a WhatsApp fallback (never a fake success).
