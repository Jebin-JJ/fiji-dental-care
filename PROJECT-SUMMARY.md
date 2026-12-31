# Fiji Dental Care Website — Project Summary

A single reference of everything built and configured for **fijidentalcare.in** (repo folder: `smilecare-dental`).

> Every item below was checked against the code on 2026-12-08. Items marked ⚠️ are known gaps, not finished work.

---

## 1. Stack

| Component | Tech |
|---|---|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| UI runtime | React 19.2 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`), design tokens in `app/globals.css` |
| Fonts | `next/font/google`: Jost (body/UI) + Bodoni Moda (headings) |
| Animation | Framer Motion, GSAP |
| Carousels | Swiper |
| Icons | Lucide React + custom dental SVGs (`components/home/dental-icons.tsx`) |
| Forms | React Hook Form |
| Toasts | Sonner |
| Theming | next-themes |
| Database | SQLite (`prisma/dev.db`) |
| ORM | Prisma 6 |
| Auth | HMAC-SHA256 signed session cookie (`admin_session`), Node `crypto` (no JWT library) |
| Password hashing | Node `crypto.scrypt` with random salt (`lib/hash.ts`), not bcrypt |
| Email | ⚠️ None. Form submissions are stored in the DB and shown in the admin panel |
| Spam protection | ⚠️ None |
| Hosting | ⚠️ Not yet decided or documented |

---

## 2. Environments

| Env | Domain | Port | DB | Path |
|---|---|---|---|---|
| Local dev | localhost:3000 | 3000 | SQLite `prisma/dev.db` | `c:\Users\amalr\.gemini\antigravity\scratch\smilecare-dental` |
| Production | https://fijidentalcare.in (planned) | — | — | ⚠️ Not deployed yet |

- Git remote: `github.com/Jebin-JJ/fiji-dental-care`
- Canonical base URL `https://fijidentalcare.in` is **hard-coded** in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` and in each page's metadata
- No staging environment

### Environment variables (`.env`, see `.env.example`)

| Var | Purpose |
|---|---|
| `DATABASE_URL` | SQLite path (`file:./dev.db`) |
| `AUTH_SECRET` | Session cookie signing key |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | First admin user, created by `prisma/seed.ts` |

---

## 3. Public pages

| URL | Page | Source |
|---|---|---|
| `/` | Home: hero, welcome, stats, services grid, why choose us, before/after, doctor teaser, membership teaser, testimonials, map, appointment CTA | Code + CMS text (`PageContent`) |
| `/about` | About the clinic | Code + CMS text |
| `/services` | Services catalogue | `lib/db.ts` (static data) |
| `/services/<slug>` | 6 service pages: `dental-implants`, `cosmetic-dentistry`, `prosthodontics`, `general-dentistry`, `paediatric-dentistry`, `root-canal` | `lib/db.ts` |
| `/meet-the-doctor` | Dr. Ajila Theresita, MDS profile | Code + CMS text |
| `/smile-gallery` | Before/after cases with drag slider | Code |
| `/membership-plans` | Membership tiers + comparison tables | Code |
| `/blog` | Blog index | DB (`BlogPost`) |
| `/blog/<slug>` | Blog article | DB (`BlogPost`) |
| `/appointment` | Booking form with live slot availability | Form → `/api/appointment` |
| `/contact` | Contact cards, map, enquiry form | Form → `/api/enquiry` |
| `/privacy-policy` | Privacy policy | Code |
| `/terms` | Terms of service | Code |
| (any unmatched URL) | Branded 404 | `app/not-found.tsx` |

Site-wide extras: navbar, footer, floating WhatsApp/call buttons, promo popup (driven by the Offers module).

---

## 4. Admin panel (`/admin`)

Custom-built. **No third-party CMS.**

| Module | Path | Function |
|---|---|---|
| Login | `/admin/login` | Email + password sign-in, 24-hour session |
| Dashboard | `/admin` | Appointment/enquiry/blog counts, today's schedule, recent activity, slot usage, quick actions |
| Appointments | `/admin/appointments` | List view + monthly calendar, search/filter, status flow `Pending → Confirmed → Completed / Cancelled`, CSV export |
| Appointment detail | `/admin/appointments/[id]` | Patient details, status change (cancelling frees the slot) |
| Availability | `/admin/appointments/availability` | Booked vs free slots per day |
| Enquiries | `/admin/enquiries`, `/admin/enquiries/[id]` | Contact-form leads, status tracking, CSV export |
| Blog | `/admin/blog`, `/new`, `/[id]/edit` | Create/edit posts, slug generator, Draft/Published/Scheduled/Archived, featured flag, SEO title/description, categories (managed via API), CSV export |
| Offers | `/admin/offers`, `/new`, `/[id]/edit` | Promo popup with image, CTA button, active flag and start/end dates |
| Page content | `/admin/content`, `/[slug]/edit` | Edit headings and text on public pages (stored as JSON in `PageContent`) |
| Settings | `/admin/settings` | Admin profile + password change; clinic name, logo, phone, WhatsApp, email, address, social links |
| Notifications | Bell in admin header | New appointment/enquiry alerts, polled every 15 s |
| Global search | Admin header | Searches appointments, enquiries and posts |
| Image upload | `/api/admin/upload` | Saves to `public/uploads/` |

---

## 5. SEO

### Per-page metadata
- Unique `<title>` and meta description on every public page
- `<link rel="canonical">` set per page (all 13 public routes + dynamic service/blog pages)
- Open Graph + Twitter card: **site-wide defaults only** (root layout); pages don't set their own OG image/title
- `robots`: index/follow site-wide, large image previews allowed

### Structured data (JSON-LD)
- `Dentist` (address, geo coordinates, opening hours, phone) on every page via root layout
- `BreadcrumbList` and `FAQPage` on main content pages (about, services, service detail, doctor, gallery, membership, appointment, contact)
- ⚠️ No `Article` schema on blog posts

### Sitemap (`/sitemap.xml`)
- 11 static routes + 6 service pages
- ⚠️ Blog posts are **not** included
- Built as static (`force-static`)

### robots.txt (`/robots.txt`)
```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: https://fijidentalcare.in/sitemap.xml
```

### Not yet done
- ⚠️ Google Search Console / Bing verification
- ⚠️ Google Analytics / Tag Manager
- ⚠️ Google Business Profile linking (important for a local clinic)

---

## 6. Security

### What's in place
- Admin session cookie: `httpOnly`, `sameSite=lax`, `secure` in production, 24-hour expiry
- Session token signed with HMAC-SHA256 using `AUTH_SECRET`
- Passwords hashed with salted scrypt
- All `/api/admin/*` routes (except login/logout) verify the signed session server-side
- Uploaded filenames sanitised
- `.env` is git-ignored

### ⚠️ Known gaps (fix before go-live)

| # | Issue | Risk | Fix |
|---|---|---|---|
| 1 | `middleware.ts` only base64-decodes the cookie and checks expiry; it **does not verify the signature**. `/admin` (dashboard) reads the DB directly as a server component with no other check | Anyone can forge a cookie and see patient names, phone numbers and today's schedule | Verify the HMAC in middleware (Web Crypto) **and** call `isAuthenticated()` in every server-rendered admin page/layout |
| 2 | `prisma/dev.db` is **committed to git** | Patient appointments, enquiries and the admin password hash are in the GitHub repo history | Add `prisma/*.db` to `.gitignore`, `git rm --cached`, and purge it from history if the repo is or was ever public |
| 3 | Hard-coded fallback `AUTH_SECRET` in `lib/auth-server.ts`, and fallback admin password `Password123` in `prisma/seed.ts` | If the env var is missing, anyone who has read the code can forge sessions | Throw at startup if `AUTH_SECRET` is unset; require `ADMIN_PASSWORD` |
| 4 | Signature and password comparisons use `===` | Timing attack (low risk) | `crypto.timingSafeEqual` |
| 5 | No security headers (no HSTS, X-Frame-Options, nosniff, Referrer-Policy, CSP) | Clickjacking, MIME sniffing | Add `headers()` in `next.config.ts` |
| 6 | Upload route accepts any file type and size | An admin (or forged session) could upload `.html`/`.svg` with script | Allow-list image MIME types + size cap |
| 7 | No rate limiting on login, appointment and enquiry endpoints | Brute force, spam bookings filling all slots | Rate limit per IP |
| 8 | No CAPTCHA on public forms | Spam | reCAPTCHA v3 or Cloudflare Turnstile |
| 9 | Admin pages not explicitly `noindex` (only robots.txt disallow) | Login page may still be indexed | `robots: { index: false }` in admin layout metadata |
| 10 | `middleware.ts` is deprecated in Next.js 16 (renamed to `proxy.ts`) | Future upgrade breakage | Migrate to `proxy.ts` |

---

## 7. Performance

- `next/font` for self-hosted, optimised fonts
- `next/image` used for images
- Most public pages are static; blog and admin dashboard are `force-dynamic`
- ⚠️ `public/images` contains duplicate originals (`.jpg.jpeg` + `.png` + `.webp` of the same shot) and `.docx` source files that get deployed publicly; move or remove them
- ⚠️ Files uploaded at runtime to `public/uploads/` are not served by `next start` (Next.js only serves `public/` files present at build time). Serve uploads via Nginx or object storage, or add an API route to serve them
- ⚠️ Admin notifications poll every 15 s while the admin tab is open

---

## 8. Forms + booking

### Appointment form (`/appointment`)
- Fields: name, phone, email, service, date, time, preferred doctor, notes
- Fetches free slots for the chosen date (`/api/appointments/availability`); Sundays and past dates blocked
- Double-booking prevented at DB level: unique `activeSlotKey` on `Appointment`, API returns **409** on conflict
- Creates an admin notification

### Contact form (`/contact`)
- Saves an `Enquiry` + creates an admin notification
- ⚠️ No email is sent to the clinic or the patient. Staff must check the admin panel

---

## 9. Database

- SQLite file `prisma/dev.db`, schema in `prisma/schema.prisma`
- Models: `Appointment`, `Enquiry`, `AdminUser`, `BlogPost`, `Category`, `Notification`, `PageContent`, `OfferPopup`, `GlobalSettings`
- Schema sync via `npx prisma db push`
- Seeds: `prisma/seed.ts` (admin user, demo data), `prisma/seed-content.ts`, `scripts/seed-cms-content.ts`, `scripts/seed-blog-whitening.ts`, `scripts/update-*.ts`
- ⚠️ SQLite is fine on a single VPS, but **will not work on Vercel or other serverless hosting** (read-only, non-persistent filesystem). Use MySQL/Postgres there
- ⚠️ No backup routine

---

## 10. Deployment

⚠️ **Not set up yet.** Suggested path, matching the Revealtek setup:

1. VPS (Ubuntu) with Node 20, Nginx, PM2, Certbot
2. Nginx reverse proxy → `localhost:<port>`; apex ↔ `www` redirect to one canonical host (`fijidentalcare.in`)
3. Let's Encrypt SSL
4. `.env` with a strong `AUTH_SECRET` + admin credentials on the server only
5. Deploy: upload code (exclude `node_modules`, `.next`, `.git`, `.env`, `prisma/*.db`, `public/uploads`) → `npm ci` → `npx prisma db push` → `npx prisma generate` → seed (first time) → `npm run build` → `pm2 restart`
6. Daily DB backup cron (copy the SQLite file, or `mysqldump` if migrated)
7. Search Console: verify, submit `/sitemap.xml`

---

## 11. Documentation files in repo

| File | Purpose |
|---|---|
| `PROJECT-SUMMARY.md` | This file |
| `task.md` | Build task log (CMS phase 2, slot-booking system) |
| `AGENTS.md` / `CLAUDE.md` | Instructions for AI coding assistants |
| `README.md` | Default create-next-app readme (⚠️ not project-specific) |
| ⚠️ `DEPLOYMENT.md` | Not written yet |
| ⚠️ `ADMIN-GUIDE.md` | Not written yet |

---

## 12. Checklists

### Public site
- ✅ 13 public pages + 6 service pages + blog
- ✅ Mobile responsive
- ✅ Branded 404
- ✅ Before/after drag slider + smile gallery
- ✅ Testimonials carousel
- ✅ Google Map embed
- ✅ Floating WhatsApp / call buttons
- ✅ Promo popup from admin Offers

### Admin
- ✅ Login with signed cookie + scrypt passwords
- ✅ Dashboard with today's schedule and counts
- ✅ Appointments list + calendar + status workflow
- ✅ Slot availability with DB-level double-booking protection
- ✅ Enquiries tracking
- ✅ Blog CMS with categories, scheduling, SEO fields
- ✅ Offers/promo popup manager
- ✅ Page content editor
- ✅ Clinic settings (phone, WhatsApp, address, logo, socials)
- ✅ Notifications bell + global search
- ✅ CSV export (appointments, enquiries, blog)

### SEO
- ✅ Unique title/description + canonical per page
- ✅ Dentist, BreadcrumbList, FAQPage JSON-LD
- ✅ sitemap.xml + robots.txt
- ⚠️ Blog posts missing from sitemap
- ⚠️ No Article schema on blog posts
- ⚠️ No per-page OG images
- ⚠️ Search Console / Analytics not connected

### Outstanding, in priority order
1. ⚠️ **Fix admin auth bypass** (middleware signature check + server-side check on admin pages): security item #1
2. ⚠️ **Remove `prisma/dev.db` from git** and purge history: security item #2
3. ⚠️ Remove hard-coded secret/password fallbacks: #3
4. ⚠️ Security headers in `next.config.ts`: #5
5. ⚠️ Upload type/size validation; serve uploads correctly in production
6. ⚠️ Rate limiting + CAPTCHA on login and public forms
7. ⚠️ Email notification to clinic on new appointment/enquiry (e.g. AWS SES / Resend)
8. ⚠️ Add blog posts to sitemap + Article JSON-LD
9. ⚠️ noindex admin pages
10. ⚠️ Migrate `middleware.ts` → `proxy.ts`
11. ⚠️ Choose hosting, write `DEPLOYMENT.md`, set up backups
12. ⚠️ Search Console, Analytics, Google Business Profile
13. ⚠️ Clean `public/images` (duplicates, `.docx` files)
14. ⚠️ Move hard-coded domain into one config value / env var

---

## 13. Quick reference

| Need to… | Where |
|---|---|
| Run locally | `npm run dev` → http://localhost:3000 |
| Log in to admin | `/admin/login` |
| See today's bookings | `/admin` |
| Manage appointments | `/admin/appointments` |
| Check free/booked slots | `/admin/appointments/availability` |
| Read contact enquiries | `/admin/enquiries` |
| Write a blog post | `/admin/blog/new` |
| Turn on a promo popup | `/admin/offers` |
| Edit page text | `/admin/content` |
| Change phone / WhatsApp / address / logo | `/admin/settings` |
| Change admin password | `/admin/settings` |
| Update DB schema | edit `prisma/schema.prisma` → `npx prisma db push` |
| Seed admin user | `npx tsx prisma/seed.ts` |
| Production build check | `npm run build` |
