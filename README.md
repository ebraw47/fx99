# FX99 Info Hub

Independent, Pakistan-focused informational and referral website for **FX99 APK** guidance.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Mobile-first premium dark UI

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Important configuration

1. Set your live referral URL in `src/config/referral.ts`:

```ts
export const FX99_REFERRAL_URL = "YOUR_REFERRAL_LINK_HERE";
```

2. Set environment values from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - optional `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

## Scripts

- `npm run dev` – local development
- `npm run build` – production build
- `npm run start` – serve production build
- `npm run lint` – ESLint

## Brand assets

Active brand files (WebP + favicon):

| Asset | Path |
|---|---|
| Header logo | `public/icons/logo-header.webp` |
| Hero logo | `public/icons/logo-hero.webp` |
| App icon | `public/icons/app-icon.webp` |
| Favicon | `public/favicon.ico` + `src/app/favicon.ico` / `icon.png` |
| General WebP images | `public/images/` |
| App screenshots | `public/screenshots/` |

Toggle usage in `src/config/assets.ts` (`ready` flags).

## Notes

- This project is not an official FX99 operator website.
- No APK binaries are hosted in the repository.
- Verified app screenshots can be added later under `public/screenshots/`.
