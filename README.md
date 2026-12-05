# Career Coaching

Responsive React, TypeScript, Vite, Tailwind CSS and Lucide website. Includes 24 prerendered pages, nine services, seven editable packages, ten sample guides, FAQs and integration-ready forms.

## Run
Use Node 22 or newer. Run npm ci, npm run dev, npm run typecheck, npm run lint, npm run build and npm run preview.

## Configuration
Edit src/config.ts with verified email, phone, international-format WhatsApp number, address, hours and social links. Empty contacts intentionally do not open fake destinations. Forms prepare local drafts; email and WhatsApp handoffs become available once configured. No draft is an appointment confirmation.

Update src/data.ts for service and package content, src/Pages.tsx for the verified coach profile and src/components.tsx for genuine approved feedback. Package prices and durations are explicitly unconfirmed. Replace sample articles and feedback after review. The CSS wordmark is provisional pending an official logo.

The frontend validates required fields, email, phone and future dates. A honeypot and interaction timer provide basic spam resistance. It has no submission endpoint, database, analytics or secrets. A future backend needs server validation, rate limiting and an agreed retention policy.

## Deployment
The GitHub Actions workflow builds and deploys dist on pushes to main. Set repository Settings > Pages > Source to GitHub Actions. Production address: https://andrewmadume.github.io/Career-Coaching/

Each route is prerendered with its own SEO metadata and canonical URL. The build generates sitemap.xml, robots.txt and a 404 fallback. For another host, change VITE_BASE_PATH, siteOrigin and siteBase, then rebuild. public/_redirects supports Cloudflare Pages; no Cloudflare account is configured.

Photos are served from Unsplash. They do not represent coaches or client endorsements. Review business-specific privacy and terms before enabling direct enquiries.

## Verification
TypeScript, ESLint and production build passed. All 24 routes rendered at a 390px viewport without horizontal overflow. Browser checks covered desktop design, mobile navigation, FAQ expansion, booking draft generation, invalid email and unconfigured WhatsApp behavior, with no observed browser errors. The automated download event check stalled and is not counted as passed. A development dependency-scanner restriction affected the Windows sandbox; production build and preview passed.
