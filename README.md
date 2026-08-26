# Entertainment Site

Starter scaffold for DioPlay — a Next.js + TypeScript + Tailwind + MDX entertainment catalog.

Features
- Next.js (TypeScript) with static MDX content in /content
- Tailwind CSS with a Netflix-like dark theme
- Supabase placeholders for future auth/comments
- i18n enabled (en, es)

Getting started (local)
1. Copy .env.example to .env.local and fill any keys you plan to use.
2. Install dependencies: npm install
3. Run dev: npm run dev
4. Open http://localhost:3000

Deploy to Vercel
1. Create a Vercel account at https://vercel.com and connect your GitHub account.
2. Import the repository dio25/entertainment-site (Vercel will detect Next.js).
3. Add environment variables from .env.example to the Vercel project settings.
4. Deploy.

Notes
- Ads: add your AdSense (or alternative) script into _document or Layout where indicated and set NEXT_PUBLIC_ADSENSE_ID.
- Donations: a PayPal donate link is included in the footer.

Next recommended tasks
- Configure Supabase and add client keys to .env
- Add a Git-based CMS or use the content/ folder directly
- Replace placeholder posters and add logos

