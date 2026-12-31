# FiJi Dental Care — Website QA & UI Audit

**Date:** 31 December 2026
**Scope:** Public website (20 pages), admin CRM (18 routes), 28 API routes, database, booking, enquiries, email, auth, SEO, build.
**Environment:** Next.js 16.2.10 (Turbopack), React 19, Prisma 6 + SQLite, tested on the local dev server plus a production build (`next build` + `next start`) in an isolated copy.
**Method:** A headless Chrome crawler (playwright-core) visited every page at 8 viewports and recorded HTTP status, page width against viewport width, overflowing elements, broken/distorted/oversized images, clipped text, tap targets under 44px, console errors and failed requests. Screenshots were reviewed by hand. APIs were tested with curl/Node against both servers. The reusable audit agent lives at `.claude/agents/fiji-dental-qa.md`.

**Status key:**
- **PASS**: tested and working.
- **FIXED**: a problem was found, fixed and retested.
- **FAIL**: still a problem, and it needs a decision or action.
- **NOT VERIFIED**: could not be tested (no external service, unsafe to test, or out of reach).

---

## Summary by priority

| Priority | Item | Status |
|---|---|---|
| Critical | The database is a local SQLite file and uploads are written to `public/uploads`. The site is on Vercel, where both writes fail or are lost on redeploy (bookings, enquiries, CMS edits, uploaded images). | **FAIL**: must be resolved before or with the next deploy (§13) |
| High | The admin password in `.env` is shorter than 12 characters and starts with a common word. Rate limiting slows guessing but cannot stop an attacker with many IP addresses. | **FAIL**: change before deploy (§12) |
| High | Re-running `prisma/seed.ts` resets the admin password, falling back to a default written in the source when `ADMIN_PASSWORD` is not set. It only runs by hand, but moving to a hosted database is exactly when it would be run. | **Open**: two-line fix recommended, not applied (§12) |
| High | Email (SMTP) is not configured, so new bookings send no email to the clinic or the patient. They appear only in the admin bell and list. | **NOT VERIFIED** (§11) |
| High | Two of the three published blog posts are placeholder seed data, titled "(Demo)" and "(Seed Data)", with text such as "This is a demo article for testing the Blog CMS". They are public and listed in the sitemap. | **FAIL**: content decision (§14) |
| High | Internal `.docx` files, including `Premium_NextJS_Dental_Clinic_Master_Prompt.docx`, could be downloaded from `/images/…` | **FIXED** |
| High | Admin pages were not noindexed (no header, and an inherited `index, follow` meta tag) | **FIXED** |
| High | The patient promotion popup was mounted on admin pages too | **FIXED** |
| High | Enquiry API: a numeric phone caused a 500, there was no rate limit or spam trap, and there were no length limits | **FIXED** |
| High | Login lockout could be bypassed: sending a fake `X-Forwarded-For` header with each attempt allowed unlimited password guesses (when hosted behind nginx/Caddy or reached directly) | **FIXED** (§12) |
| High | Final pre-deployment security review: rate limits on login, booking, enquiry and test email; header spoofing; lockout expiry; per-visitor isolation; auth regression; admin CSS; git diff; build | **PASS** (§12, final review) |
| Medium | Every page title repeated the brand (`About Us \| Fiji Dental Care \| Fiji Dental Care`) | **FIXED** |
| Medium | 12 pages shared the homepage's `og:title` and `og:url`, and there was no default share image | **FIXED** |
| Medium | Structured data (JSON-LD) was injected after hydration instead of being in the HTML, and the Dentist schema image was a 404 | **FIXED** |
| Medium | 6 pages had no `<h1>` | **FIXED** |
| Medium | The sitemap had no blog posts | **FIXED** |
| Medium | 5 images had invalid `sizes` values, so phones got under-sized images; 4 images on `/about` had no `sizes` at all | **FIXED** |
| Medium | There were no security headers, and `X-Powered-By` was exposed | **FIXED** |
| Medium | Contact email differs between pages (`drajila@fijidentalcare.com` against `info@fijidentalcare.in`) | **NOT VERIFIED**: owner to confirm |
| Medium | Every admin page had an empty 64px dark band above its header | **FIXED** |
| Low | Assorted UI fixes (§4) | **FIXED** |

---

## 1. Discovered public pages

Found from `/sitemap.xml`, the navigation and in-page links. Each was tested at all 8 viewports.

| Page | Status | H1 | JSON-LD |
|---|---|---|---|
| `/` | PASS | 1 | Dentist |
| `/about` | PASS | 1 | Dentist, BreadcrumbList |
| `/services` | PASS | 1 | Dentist, BreadcrumbList, LocalBusiness |
| `/services/dental-implants` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/services/cosmetic-dentistry` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/services/prosthodontics` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/services/general-dentistry` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/services/paediatric-dentistry` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/services/root-canal` | PASS | 1 | Dentist, BreadcrumbList, FAQPage |
| `/meet-the-doctor` | FIXED (no H1 before) | 1 | Dentist, BreadcrumbList |
| `/smile-gallery` | PASS | 1 | Dentist, BreadcrumbList |
| `/membership-plans` | PASS | 1 | Dentist, BreadcrumbList |
| `/blog` | FIXED (no H1 before) | 1 | Dentist |
| `/blog/teeth-whitening-in-hosur` | FIXED (schema added) | 1 | Dentist, BlogPosting, BreadcrumbList |
| `/blog/cosmetic-dental-trends-2026` | FIXED (schema added); content is placeholder | 1 | Dentist, BlogPosting, BreadcrumbList |
| `/blog/understanding-dental-implants` | FIXED (schema added); content is placeholder | 1 | Dentist, BlogPosting, BreadcrumbList |
| `/appointment` | FIXED (no H1 before) | 1 | Dentist, BreadcrumbList |
| `/contact` | FIXED (no H1 before) | 1 | Dentist, BreadcrumbList |
| `/privacy-policy` | FIXED (no H1 before) | 1 | Dentist |
| `/terms` | FIXED (no H1 before) | 1 | Dentist |
| Unknown URL (e.g. `/nope`) | PASS: 404 page, `noindex` | — | — |

## 2. Admin routes and modules

All admin routes need a signed session cookie. Without one, `proxy.ts` redirects to `/admin/login?next=…`. Every admin response now carries `X-Robots-Tag: noindex, nofollow, noarchive` and `<meta name="robots" content="noindex, nofollow">`.

| Module | Routes | Status |
|---|---|---|
| Dashboard | `/admin` | PASS: real counts, today's slots, recent activity |
| Appointments | `/admin/appointments`, `/admin/appointments/[id]`, `/admin/appointments/availability` | PASS: list, filter, detail, status changes, delete, email retry |
| Enquiries | `/admin/enquiries`, `/admin/enquiries/[id]` | PASS: list, detail, status changes, delete |
| Blog | `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]/edit` | PASS: create, edit, delete, categories (an in-use category cannot be deleted) |
| Page content (CMS) | `/admin/content`, `/admin/content/[slug]/edit` | PASS: read and save; only fields the page defines are accepted |
| Offers popup | `/admin/offers`, `/admin/offers/new`, `/admin/offers/[id]/edit` | PASS: create, partial update, toggle (fields kept), delete |
| Settings | `/admin/settings` | PASS: profile, password (min 8 characters), site details, email settings (password never returned) |
| Login | `/admin/login` | PASS |
| Global | Search, notification bell, mark-read, mark-all-read, CSV exports | PASS |

Not built (requested by the brief but missing from the codebase, so not tested): blog tags, a media library, SEO/reCAPTCHA/analytics/maintenance-mode/feature-flag settings, and multiple admin accounts or roles.

## 3. Responsive results by viewport

Viewports: 320×640, 375×812, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080.
- **Public:** 20 pages × 8 viewports (160 page views), then re-runs of the 12 changed pages.
- **Admin:** 11 pages × 8 viewports (88 page views), then a re-run of the 5 changed pages.

| Check | 320 | 375 | 430 | 768 | 1024 | 1366 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|
| Page wider than viewport (horizontal scroll) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Elements overflowing their container | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Clipped text | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Broken, distorted or alt-less images | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Images far larger than their slot | PASS | PASS | PASS | PASS | PASS | PASS | PASS | FIXED (`/about`) |
| JavaScript errors and failed requests | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Tap targets ≥ 36–44px (mobile only) | FIXED | FIXED | FIXED | — | — | — | — | — |

Notes:
- The only remaining "small targets" are the two hidden spam-trap fields (`#website` and `#contact-website`). They are off-screen and out of the tab order by design.
- Dev-mode console warnings saying an image "was detected as LCP" are caused by the crawler scrolling the page. Above-the-fold hero images already use `priority`.
- The "N" badge in the corner of screenshots is the Next.js dev indicator and does not appear in production.
- Admin detail and edit pages (`[id]` routes) were tested functionally and return 200, but were not part of the viewport matrix.

## 4. UI issues fixed

| Issue | Where | Fix |
|---|---|---|
| The centre crop cut the smile in half on blog cards and the article hero image | `/blog`, `/blog/[slug]` | Focal point moved to 68% from the top so the smile stays in frame |
| Six pages had no main heading | appointment, blog, contact, privacy, terms, meet-the-doctor | `SectionHeader` gained an `as="h1"` option; the doctor's name became the H1. No visual change. |
| Phones were served images smaller than their slot (invalid media queries such as `(max-w-768px)`) | `/`, `/blog`, `/blog/[slug]`, `/meet-the-doctor` | Corrected to valid `(max-width: …)` queries |
| Four photos had no `sizes`, so the 1920px file was downloaded for ~384px slots | `/about` | Accurate `sizes` added |
| Empty 64px dark band above the header on every admin page (the body's padding for the public navbar applied to admin too) | all `/admin` pages | The padding is removed when the admin shell is on the page; public pages are unchanged (checked) |
| Patient promotion popup could open over the CRM | all `/admin` pages | The popup is skipped on `/admin` routes |
| Blog editor toolbar buttons were 28px on phones | admin blog new/edit | 36px minimum below the `sm` breakpoint |
| The "Featured post" checkbox had no label (18px target, unnamed for screen readers) | admin blog new/edit | The whole row is now its `<label>` |
| The admin blog list loaded a 4160px original for a 48px thumbnail | `/admin/blog` | Uses `next/image` at thumbnail size |
| The footer `tel:` link contained spaces | footer | Digits only |
| The contact form hid the server's error message | `/contact` | Shows the server's message, with length limits on the fields |
| Admin redesign (earlier in this session): light ivory workspace, dark sidebar, reusable component kit, mobile drawer, accessible dialogs | all admin | Done earlier; regression-tested here |

## 5. Broken links and buttons

| Check | Status |
|---|---|
| All internal links on the public site (20 distinct pages, plus the `#compare-plans-section` anchor) | PASS: all return 200 |
| `tel:`, `mailto:` and WhatsApp (`wa.me`) links | PASS: correctly formed (footer `tel:` FIXED) |
| Google Maps links and the `/contact` map embed | PASS: the embed loaded at all 8 viewports on retest (one earlier run failed only because this machine lost its internet connection) |
| Facebook and Instagram links (`facebook.com/fijidentalcare`, `instagram.com/fijidentalcare`) | **NOT VERIFIED**: owner to confirm these are the clinic's real accounts. They are also listed in the structured data. |
| Booking and enquiry submit buttons | PASS (see §9 and §11) |
| Admin buttons (status changes, delete with confirmation, toggles, save) | PASS |

## 6. Image and asset issues

| Issue | Status |
|---|---|
| Broken images | PASS: none |
| Missing alt text | PASS: none on the public site |
| Distorted images (stretched aspect ratio) | PASS: none |
| Structured-data image `/images/logo.png` did not exist (404) | FIXED: now `/images/og-default.jpg`, with `/images/fiji_logo.webp` as the logo |
| No social share image | FIXED: added `/images/og-default.jpg` (1200×630). It is built from the clinic's own photo of the FiJi name plaque and Dr. Ajila's card, shown whole on the brand's dark brown. No stock imagery. |
| `.docx` working files publicly downloadable | FIXED: moved to `docs/source-content/` (kept, no longer served) |
| Large source images | **FAIL (Low)**: see below |

These are oversized originals. Visitors receive resized versions through `next/image`, so this mainly affects repository size and the first resize on the server. Re-exporting them at about 2400px wide would cut roughly 12 MB:
- `warm-smile.png` (1826 KB)
- `dr-ajila-theresita.png` (1804 KB)
- `Professional Dental Clinic Portrait (1).png` (1804 KB)
- `fiji logo.png` (1481 KB)
- `aji_profile.webp` (1480 KB, 5184×3456)
- clinic photos `IMG-20260718-WA00xx` (680–940 KB each)
- `/fiji-logo.jpg` (692 KB)

## 7. SEO: titles and descriptions

All public titles now follow `<Page> | Fiji Dental Care` and are unique. Each page keeps its existing description, and long descriptions are trimmed to about 160 characters at a word boundary.

| Page | Before | After |
|---|---|---|
| `/` | Fiji Dental Care | Fiji Dental Care \| Dental Implants & Prosthodontist in Hosur |
| `/about` | About Us \| Fiji Dental Care \| Fiji Dental Care | About Us \| Fiji Dental Care |
| `/appointment` | Book an Appointment \| Fiji Dental Care Hosur \| Fiji Dental Care | Book an Appointment in Hosur \| Fiji Dental Care |
| `/blog` | Clinical Blog & Patient Guide \| Fiji Dental Care Hosur \| Fiji Dental Care | Clinical Blog & Patient Guide \| Fiji Dental Care |
| `/contact` | Contact Us \| Fiji Dental Care Hosur \| Fiji Dental Care | Contact Us & Directions in Hosur \| Fiji Dental Care |
| `/meet-the-doctor` | Meet Dr. Ajila Theresita MDS - Chief Dental Specialist \| Fiji Dental Care \| Fiji Dental Care | Meet Dr. Ajila Theresita, MDS \| Fiji Dental Care |
| `/membership-plans` | Dental Membership Plans & Packages \| Fiji Dental Care \| Fiji Dental Care | Dental Membership Plans & Packages \| Fiji Dental Care |
| `/services` | Dental Services & Treatments \| Fiji Dental Care \| Fiji Dental Care | Dental Services & Treatments in Hosur \| Fiji Dental Care |
| `/services/<slug>` (6 pages) | e.g. Dental Implants \| Fiji Dental Care Hosur | e.g. Dental Implants in Hosur \| Fiji Dental Care |
| `/smile-gallery` | Smile Gallery & Before-After Transformations \| Fiji Dental Care \| Fiji Dental Care | Smile Gallery & Before-After Cases \| Fiji Dental Care |
| `/privacy-policy`, `/terms` | Privacy Policy \| Fiji Dental Care \| Fiji Dental Care | Privacy Policy \| Fiji Dental Care |
| `/blog/<slug>` | `<title> \| Fiji Dental Care \| Fiji Dental Care` | `<title> \| Fiji Dental Care`. A custom SEO title that already names the clinic is used as-is. |
| `/admin/*` | Public homepage title | Fiji Dental Care Admin (noindex) |

## 8. Metadata added

| Item | Status |
|---|---|
| Canonical URL on every public page | PASS (already correct) |
| Per-page `og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:locale`, `og:site_name` | FIXED: one helper, `lib/seo.ts`, used by every page |
| Twitter `summary_large_image` card with a per-page title, description and image | FIXED |
| Blog posts: `og:type=article` with the post's own image | FIXED |
| Default share image `/images/og-default.jpg` (1200×630) | FIXED (added) |
| JSON-LD rendered in the server HTML as a plain `<script>` with `<` escaped, per the Next.js guide | FIXED (previously added after hydration through `next/script`) |
| `BlogPosting` and `BreadcrumbList` on blog posts | FIXED (added) |
| `robots.txt`: disallow `/admin` (previously only `/admin/`) and `/api/`, plus a sitemap link | FIXED |
| `sitemap.xml`: core pages, 6 services and published blog posts with real `lastModified`, refreshed hourly | FIXED |
| Admin: `X-Robots-Tag` header plus a `noindex, nofollow` meta tag, and no OG tags | FIXED |
| 404 page: `noindex` | PASS |

## 9. Backend and API results

28 API routes. Every `/api/admin/*` endpoint (30 method/route pairs) was called without a session: all returned **401**, and a forged cookie was also rejected (401).

| Area | Result |
|---|---|
| Admin auth guard on all write and read APIs, including the CSV exports of patient data | PASS |
| `GET /api/admin/content/[slug]` is readable without a session | PASS (by design): the public pages load their CMS text through it; it returns published copy only, and `PUT` needs a session |
| `POST /api/appointment`: validation, past dates, double-booking, rate limit of 5 per 10 min | PASS: invalid phone 400, past date 400, same slot 409 |
| `GET /api/appointments/availability` | PASS: booked slots are shown as unavailable |
| `POST /api/enquiry` | FIXED: bad JSON returns 400 (was 500); a numeric phone returns 400 (was 500); messages over 3000 characters return 400; spam-trap field; rate limit of 5 per 10 min; IDs no longer collide after deletions; the response no longer echoes back the full record |
| Offers API | FIXED earlier: saving a partial update (such as the on/off toggle) used to erase the other fields |
| Upload API | FIXED earlier: checks real file contents (JPG/PNG/WebP/GIF/AVIF only), 5 MB limit, rejects SVG/HTML. Verified: a disguised file is rejected. |
| Notifications: list, mark one read, mark all read, unknown ID | PASS (200, 200, 404) |
| Rate limits: client IP detection | FIXED: the IP used to be taken from the first `X-Forwarded-For` entry, which the client controls. It now uses the last entry, added by the nearest proxy. This applies to the login, booking, enquiry and email-test limits. |
| Rate limits are kept in server memory | Note: they reset on restart and are not shared between serverless instances |

## 10. Database verification

- **Engine:** SQLite through Prisma (`DATABASE_URL` uses the `file:` scheme). The brief assumed MongoDB; the project does not use MongoDB.
- **Current records** (counts only):
  - 10 appointments, 5 enquiries;
  - 4 blog posts (3 Published, 1 Draft), 12 categories;
  - 0 offers, 7 CMS pages, 1 global-settings row, 0 email-settings rows;
  - 1 admin user, 12 notifications.
- **Real customer data:** no real appointment or enquiry was read in detail, changed or deleted.
- **Test records:** all were named "QA TEST" and created on a future date (9 Feb 2027, 6 PM) so no real slot was blocked:
  - appointment `FDC-2026-0011` and enquiry `ENQ-2026-0006` were created, taken through every status, then deleted;
  - their four bell notifications were deleted by ID;
  - one throwaway notification used to test mark-read was deleted.
  - Final check: **0** records containing "QA TEST".
- **Integrity:** cancelling a booking frees its slot (`activeSlotKey` cleared). Deleted records return 404.
- **Test-data incident during the final review (resolved):**
  - **What happened:** the isolated production server used for testing was built in a copy of the project that links to the real `node_modules`. Prisma resolves the relative SQLite path from its real location, so that server wrote to the real `prisma/dev.db`, not the copy.
  - **What it left behind:** two "happy path" checks created one booking ("QA TEST Regression", 10 Mar 2027, 11:00 AM, holding that slot) and one enquiry, plus their two bell notifications. No email was sent, because SMTP is not configured.
  - **Clean-up:** the four records were found minutes later and deleted by exact ID. Counts are back to 10 appointments, 5 enquiries and 12 notifications (10 unread), the slot is free, and **0** "QA TEST" records remain.
  - **Nothing else was written:** sign-ins and test-email checks only read, and rejected requests (400/429) never reach the database. No real record was read in detail, changed or deleted.
  - **Prevention:** the QA agent's instructions (`.claude/agents/fiji-dental-qa.md`) now require a test copy to use its own absolute `DATABASE_URL` before any write test.

## 11. Appointment and SMTP results

| Check | Status |
|---|---|
| Booking form: validation, slot list (Tuesday 4–6 PM only), past dates blocked, double-booking blocked | PASS |
| Booking saved and visible in admin as Pending | PASS |
| Status flow Pending → Confirmed → Completed → Cancelled | PASS |
| Email settings | Not configured: sending is off, no SMTP host or password saved |
| Email to the clinic on a new booking | **NOT VERIFIED**: recorded as `NotConfigured`; nothing was sent |
| Acknowledgement email to the patient | **NOT VERIFIED**: recorded as `Skipped` |
| Retry email from the admin | PASS: correctly reports "Email not configured" |
| Email on a new enquiry | Not built: enquiries only create an admin bell notification |

No email was sent during this audit, and none can be called "delivered". Once SMTP is configured:
1. Use **Admin → Settings → Email → Send test** to a clinic-owned address.
2. A success there means the mail server **accepted** the message. Inbox delivery is confirmed only when someone checks that mailbox.

## 12. Auth and security

| Check | Status |
|---|---|
| Unauthenticated access to `/admin/*` redirects to login (with return path); signed-in users visiting `/admin/login` go to the dashboard | PASS |
| Session cookie is HMAC-signed and checked with a timing-safe comparison; a forged cookie is rejected | PASS |
| Cookie flags `HttpOnly`, `Secure`, `SameSite`, 24h expiry | PASS (checked on the production server) |
| The app refuses to run in production without an `AUTH_SECRET` of at least 16 characters; the secret is set | PASS |
| Production login, protected pages and APIs with a session, logout | PASS |
| Login rate limit (10 per 15 min) | **FIXED and verified**: see the lockout test below |
| Logout is stateless: a copied cookie stays valid until it expires (24h) | Note (Low) |
| Security headers `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`; `X-Powered-By` removed | FIXED |
| Internal documents publicly downloadable | FIXED |
| Secrets in this report or the logs | None printed. Credentials were read from `.env` inside scripts only. |

### Login lockout test

Run against a separate production server (`next start` on port 3100) with its own in-memory counter, so the clinic's real login was never locked. The "behind proxy" runs used a small proxy that appends the visitor's IP to `X-Forwarded-For` exactly as nginx's `proxy_add_x_forwarded_for` does, which matches hosting option B.

| Test | Before fix | After fix |
|---|---|---|
| 10 wrong passwords from one visitor | 401 × 10 | 401 × 10 |
| 11th attempt | 429, `Retry-After: 900`, "Too many sign-in attempts. Try again in 15 minutes." | same |
| Correct password during the lockout | 429 (blocked) | 429 (blocked) |
| Locked-out visitor adds a fake `X-Forwarded-For` | **401, guessing continues** | 429 |
| Correct password with a fake IP while locked out | **200, signed in** | 429 |
| 25 guesses, each with a different fake IP | **25 × 401 (no limit)** | 25 × 429 |
| Fake `X-Real-IP` header | 429 | 429 |
| A different real visitor while the first is locked out | 401 (not affected) | 401 (not affected) |
| Counter resets after the window (real code, 300 ms test window) | — | PASS |
| Login page while locked out | — | Shows the message in the red error box; the visitor stays on the sign-in page |

Hosting notes:
- **Vercel** replaces `X-Forwarded-For` with the real visitor IP, so the old code was safe there. Vercel's documentation (vercel.com/docs/headers/request-headers) says: "we currently overwrite the X-Forwarded-For header and do not forward external IPs. This restriction is in place to prevent IP spoofing."
- **nginx/Caddy** append the real IP as the last entry, which the fix now reads.
- **Two proxies** (for example Cloudflare in front of nginx): the last entry is the outer proxy, so visitors share one counter. Configure nginx's `real_ip` module there.
- **Direct exposure:** `next start` facing the internet directly cannot be protected this way, because Next.js passes the client's header through. It also has no HTTPS, which the `Secure` admin cookie needs, so it must always sit behind a proxy or platform.

### Final pre-deployment security review (31 December 2026)

**Setup:**
- The final code was built for production (`next build`) and served with `next start`.
- Two proxies sat in front of it:
  - a **Vercel-style proxy**, which replaces `X-Forwarded-For`, `X-Real-IP` and `X-Vercel-Forwarded-For` with the real connecting IP (Vercel's documented behaviour);
  - an **nginx-style proxy**, which appends the real IP.
- Each simulated visitor connected from its own loopback address (127.0.0.x), so the "different visitor" checks used genuinely different IPs.
- No change to the security logic was needed during this review.

**1. Code review of `lib/rate-limit.ts`:**

| Point | Finding |
|---|---|
| IP source | Uses the last `X-Forwarded-For` entry, the one added by the nearest trusted proxy. Client-supplied entries are ignored. Empty or malformed entries are skipped. |
| Window | Fixed window per key. The counter starts at the first attempt; at the limit, requests get 429 with `Retry-After`. Expired buckets are replaced on the next request. |
| Memory | Expired buckets are cleaned up once there are more than 5,000 keys. Behind a proxy, keys are real visitor IPs, so growth is bounded by real traffic. |
| Call sites | Login (10 per 15 min), booking (5 per 10 min), enquiry (5 per 10 min), test email (10 per 10 min, after the sign-in check). Booking and enquiry are checked before the request body is read, so rejected requests cost nothing and write nothing. |

**2–7. Live results (44 checks plus a timing test, all PASS):**

| Area | Check | Result |
|---|---|---|
| Login (Vercel-style) | 10 wrong passwords → 401; 11th → 429 with `Retry-After: 900` | PASS |
| Login (Vercel-style) | Correct password while locked → 429 | PASS |
| Login (Vercel-style) | Fake `X-Forwarded-For`, `X-Real-IP` or `X-Vercel-Forwarded-For` while locked → 429 | PASS |
| Login (Vercel-style) | 20 guesses with rotating fake IPs → 20 × 429 | PASS |
| Login (Vercel-style) | Another visitor during the lockout → 401 (allowed to try); correct password → 200 | PASS |
| Login (nginx-style) | 11 attempts → 10 × 401 + 429. A fake single IP, a fake chain, 20 rotating fake IPs, a malformed header and a 500-entry header all → 429. Another visitor → 401. | PASS |
| Login (nginx-style) | A ~25 KB header → 431 from Node's header-size limit, before the app runs (safe) | PASS |
| Login (no proxy) | A fake header still works when `next start` is reached directly. This is the documented limitation; it does not apply on Vercel. | Expected |
| Booking | 5 requests → 400; 6th → 429 "Too many booking attempts…", `Retry-After: 600`; a fake IP → 429; another visitor → 400 (allowed); the same visitor can still send an enquiry (separate limit) | PASS |
| Enquiry | 5 → 400; 6th → 429 "Too many messages sent…", `Retry-After: 600`; a fake IP → 429; another visitor → 400 (allowed) | PASS |
| Test email | Not signed in → 401 (before the limit); 10 requests → 502 "SMTP settings have not been saved" (nothing sent); 11th → 429; a fake IP → 429; the same session from another IP → 502 (allowed) | PASS |
| Lockout expiry, exact boundary | The real `rate-limit.ts` with the login route's arguments and a simulated clock: blocked at 14:59.999 (retry 1 s), allowed at 15:00.000. Another IP was allowed throughout. | PASS |
| Lockout expiry, real time | A visitor was locked out through the Vercel-style proxy (11th attempt → 429, `Retry-After: 900`); checks at 14:30 and 15:05 were still running when this was written | Pending |
| Auth | Signed-out `/admin/*` → 307 to `/admin/login?next=…`. Forged cookie → 307 (page) / 401 (API). 12 admin APIs without a session → 401. | PASS |
| Auth | Sign-in → 200 with `HttpOnly`, `Secure`, `SameSite`. Signed in: `/admin` 200, admin API 200, `/admin/login` → 307 to `/admin`. Logout clears the cookie. | PASS |
| Happy paths | A valid booking → 201 and a valid enquiry → 201: the rate-limit change does not block real use. These created test records; see §10. | PASS |

**Rate-limit side effects (accepted, low risk):**
- **Window boundary:** because the window is fixed, a visitor can fit 10 attempts at the end of one window and 10 at the start of the next, so 20 at most in quick succession.
- **Short waits:** the window counts from the first attempt, so a visitor locked out at minute 12 waits 3 minutes. The message shows the real remaining time.

**8. Admin CSS change (`app/globals.css`):**
- **The rule:** `body:has(.admin-theme) { padding-top: 0 }`. Only the admin shell renders `.admin-theme`; nothing on the public site does. The rule is present in the production CSS.
- **Public pages:** the production build was checked in a browser. All 20 public pages from the sitemap, at 375 and 1366, kept the 64px body padding, with the H1 below the fixed navbar, no `.admin-theme` element and no horizontal overflow: **0 problems in 40 checks**.
- **Admin pages:** all 8, at 375 and 1366, have 0 padding with the header at the top.
- **Older browsers:** a browser without `:has()` simply ignores the rule. The only effect is the old empty band; nothing breaks.

**9. Git diff review:**
- **What's in the tree:** nothing has been committed since `062302e`, so the working tree holds the earlier admin redesign, the earlier email/booking work and this audit (96 modified files, 67 new).
- **Audit's own changes:** files changed during the audit were matched by modification time. Every one was an intended edit. Besides those, `next-env.d.ts` was only touched (no content change) and `tsconfig.tsbuildinfo` is gitignored.
- **Red-flag scan of the whole diff:**
  - No build-copy settings leaked; `next.config.ts` holds only the security headers.
  - No secrets were added. `lib/session-token.ts` has a dev-only fallback that production refuses: it throws if `AUTH_SECRET` is missing.
  - No `debugger` statements. `console.log` appears only in command-line seed and image scripts.
  - The diff deleted 13 auth-check lines across 8 files. Each one was re-added in the same file (refactors), and the live sweep confirms every admin API still returns 401 without a session.
- **Untracked files (not part of this audit):** `fix_type.js`, `update_image.js` and `scripts/crop-gallery.mjs` are one-off scripts. Nothing imports them and they don't affect the build. Review them before committing. `.claude/settings.json` only lists enabled plugins.

**Admin password.** The admin password in the local `.env` was checked without printing it:

| Check | Result |
|---|---|
| Length of 12 characters or more | **FAIL** |
| Mix of 3 or more character types | PASS |
| Does not start with a common word | **FAIL** |

Rate limiting slows guessing, but it cannot stop an attacker with many addresses. That could be a botnet, an IPv6 range that rotates addresses, or different Vercel instances, which each keep their own counter. Change the password to a long passphrase in Admin → Settings before deploying, and make sure the production environment does not use this one. Sign-in checks only the hashed password in the database, so changing it there retires the old one. The Settings form accepts 8 characters; choose 12 or more.

**Seed script resets the admin password (not changed, owner decision).**
- **The problem:** `prisma/seed.ts` upserts the admin account. Its `update` branch rewrites `passwordHash` from `ADMIN_PASSWORD`, and when that variable is not set it falls back to a default password written in the source code.
- **When it bites:** the seed is not part of `build` or deploy and only runs by hand. Running it after changing the password in Settings, for example while moving to a hosted database, would silently reset the password, possibly to the public default.
- **Recommended fix:** a two-line change. Make the `update` branch leave `passwordHash` alone, and make the seed stop with an error when `ADMIN_PASSWORD` is missing instead of using a default.

## 13. Build and deployment

| Check | Status |
|---|---|
| `tsc --noEmit` | PASS (0 errors, re-run on the final code) |
| `eslint .` | PASS: 0 errors and 22 warnings, all pre-existing (`<img>` in the blog editor preview, hook dependency hints) |
| `next build` (production) | PASS: re-run on the final code (50 static pages). Run in an isolated copy so the running dev server's `.next` folder was not touched. The copy needed a build-only Turbopack setting to follow its linked `node_modules`; the real project config has no such change. |
| Production smoke test (`next start`) | PASS: 15 routes, headers, login and session, 404s |
| `postinstall: prisma generate` | FIXED (added), so the Prisma client is generated on a fresh install or CI |
| **Hosting with SQLite and local uploads** | **FAIL (Critical)** |

The site is deployed on Vercel. There the filesystem is read-only and is reset on each deploy. New bookings, enquiries, CMS edits and uploaded images would fail to save or would be lost. There are two options:

| Option | What it involves |
|---|---|
| A | Move the database to a hosted service (for example Postgres or Turso/libSQL, both supported by Prisma) and move uploads to object storage. |
| B | Host on a VPS or a platform with a persistent disk, and keep SQLite with regular backups. |

## 14. Remaining manual items

| # | Item | Who | Priority |
|---|---|---|---|
| 1 | The site is on Vercel, where SQLite and local uploads cannot persist. Before or with the next deploy, choose option A (keep Vercel; move to a hosted database and object storage) or option B (move to a server with a persistent disk) in §13 | Owner / developer | Critical |
| 2 | Configure SMTP in Admin → Settings → Email, send a test to a clinic-owned inbox, and confirm it arrives | Owner | High |
| 3 | Unpublish or rewrite "Cosmetic Dental Trends in 2026 (Demo)" and "Understanding Dental Implants (Seed Data)" | Owner | High |
| 4 | Confirm the correct public email. `drajila@fijidentalcare.com` is hardcoded on Home, Contact, Membership and CMS defaults; the footer shows `info@fijidentalcare.in` from Settings; the privacy page uses `privacy@fijidentalcare.in` | Owner | Medium |
| 5 | Confirm the Facebook and Instagram URLs, or remove them from the footer and structured data | Owner | Medium |
| 6 | Decide whether new enquiries should also send an email notification (not built) | Owner | Medium |
| 7 | Re-export the oversized source images listed in §6 | Developer | Low |
| 8 | If the site goes behind Cloudflare plus nginx, configure nginx's `real_ip` module so the login limit counts each visitor separately (§12) | Developer | Low |
| 9 | Optional: server-side session revocation on logout | Developer | Low |
| 10 | The booking success message contains a hardcoded phone number; move it to Settings | Developer | Low |
| 11 | The moved `.docx` files (including the "Master Prompt" document) are in earlier git commits. If the repository is or becomes public, treat them as published, or rewrite the history. | Owner / developer | Medium |
| 12 | **Before deploying:** change the admin password to a long passphrase (§12, final review), and check that the Vercel environment's `AUTH_SECRET` is set (at least 16 characters) | Owner | High |
| 13 | **Before seeding any database (including a new hosted one):** apply the seed-script fix in §12 (final review), or set `ADMIN_PASSWORD` to the new passphrase, so the seed cannot reset the admin password to an old or default value | Developer | High |
| 14 | **After deploying:** confirm Vercel's IP handling on the live site from a phone on mobile data, so the office connection is not affected. Make 11 wrong sign-in attempts and expect the 11th to show "Too many sign-in attempts". Then make one more attempt with a fake `X-Forwarded-For` header (a developer can do this with curl), expect it to still be blocked, and wait 15 minutes. Until this is done, live Vercel behaviour is verified by documentation and simulation only. | Developer | Medium |
| 15 | Rate limits are counted separately on each Vercel instance and reset on cold starts. For a hard limit, move the counter to a shared store (for example Upstash Redis or Vercel KV). | Developer | Medium |
| 16 | Decide whether to add a per-account limit on failed sign-ins. This stops IP rotation, including attackers with an IPv6 range, but someone who knows the admin email could then lock the clinic out for 15 minutes at a time. Alternatively, group IPv6 addresses by their /64 range. | Owner / developer | Medium |
| 17 | Bookings are limited to 5 per IP every 10 minutes. Staff who enter phone bookings through the public form from the clinic's Wi-Fi will hit this after 5 (the admin has no "add appointment" feature). Raise the limit or add an admin booking form if this happens. | Owner | Low |
| 18 | If a CDN or proxy is ever put in front of Vercel (for example Cloudflare), Vercel sees the proxy's IP, so all visitors would share one counter. Re-check rate limiting if that happens. | Developer | Low |
| 19 | Commit the work in reviewed chunks (admin redesign, email/booking, audit fixes), and leave out `fix_type.js`, `update_image.js` and `.claude/settings.json` unless they are wanted | Developer | Low |
| 20 | After deployment, submit `https://fijidentalcare.in/sitemap.xml` in Google Search Console and test a page in the Rich Results Test | Owner | Low |

### Files changed in this audit
- **Added:**
  - `lib/seo.ts`
  - `app/admin/layout.tsx` (server wrapper)
  - `components/admin/admin-shell.tsx` (the former admin layout)
  - `public/images/og-default.jpg`
  - `docs/source-content/` (moved `.docx` files)
  - `.claude/agents/fiji-dental-qa.md`
  - this report
- **Edited:**
  - `app/layout.tsx`, `app/globals.css`, `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `proxy.ts`, `package.json`
  - `lib/rate-limit.ts`
  - `app/api/enquiry/route.ts`
  - the page metadata in `about`, `appointment`, `blog`, `blog/[slug]`, `contact`, `meet-the-doctor`, `membership-plans`, `privacy-policy`, `services`, `services/[slug]`, `smile-gallery`, `terms`
  - `app/page.tsx`, `app/about/page.tsx`
  - `app/admin/blog/page.tsx`, `app/admin/blog/new/page.tsx`, `app/admin/blog/[id]/edit/page.tsx`
  - `components/shared/json-ld.tsx`, `section-header.tsx`, `contact-form.tsx`, `promo-popup.tsx`
  - `components/layout/footer.tsx`
