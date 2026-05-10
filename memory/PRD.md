# Şəki Restoranı — PRD

## Original Problem Statement
Premium, elegant, modern restaurant website for "Şəki Restoranı" (Bakı, Badamdar) using React + Tailwind + Framer Motion. Entire site in Azerbaijani. Combines traditional Şəki cultural aesthetics with modern luxury UI. Palette: dark brown (#2B1B12), gold (#C9A227), white.

## Business Info
- Name: Şəki Restoranı
- Address: 286K, Badamdar Şossesi, Bakı
- Phone: +994 70 502 13 83 (tel:+994705021383)
- Rating: 4.4 (115 reviews)
- Cuisine: Traditional Azerbaijani, specialty Şəki Piti

## User Choices (from ask_human)
- Static site + reservation form (MongoDB-backed)
- Unsplash food imagery
- Google Maps embed (no API key)

## Architecture
- Frontend: React 19 + Tailwind + Framer Motion + Sonner toasts + Lucide icons
- Backend: FastAPI + Motor (async MongoDB)
- Fonts: Cormorant Garamond (headings, serif), Outfit (body, sans)
- Single-page (smooth-scroll anchored sections)

## Implemented (2025-12)
- Hero with parallax food image, Azerbaijani heading, CTA, trust badge ⭐4.4 · 115 rəy
- Features (3 cards): Həqiqi Şəki Pitisi, Təbii məhsullar, Ailəvi mühit
- About section (story + 3 stats)
- Gallery (5 dishes, bento grid, full lightbox with prev/next/ESC/keyboard nav)
- Menu Preview (6 dishes with prices: Piti, Sac Qovurma, Kabab, Düşbərə, Şah Plov, Paxlava)
- Testimonials carousel (4 reviews, auto-rotate + manual dots)
- Contact: reservation form (POST /api/reservations) + address + hours + Google Maps iframe + click-to-call
- Sticky transparent navbar (transitions to solid on scroll, mobile menu)
- Footer (logo, nav, address, phone, social icons, copyright)
- All sections animated with Framer Motion (fade-up, stagger, parallax)
- Ornament SVG texture pattern as subtle background

## API Endpoints
- GET /api/ — health
- POST /api/reservations — create reservation (validated)
- GET /api/reservations — list (admin)
- GET/POST /api/status — kept from template

## Test Coverage
- Backend: 9/9 pytest pass (validation, persistence, no _id leak)
- Frontend: all 8 sections present, lightbox works, mobile menu works, tel: links correct, Google Map embedded

## Personas
- Local Bakı diners seeking authentic Şəki cuisine
- Family groups looking for warm hospitality
- Tourists wanting traditional Azerbaijani food
- Phone-call reservers and online form users

## Backlog (P1)
- Admin dashboard to view/manage reservations
- Email/SMS notification on reservation (Twilio/Resend)
- Full menu page (current is preview only)
- Multi-language (RU/EN) toggle
- Instagram feed integration
- SEO: structured data (LocalBusiness JSON-LD), sitemap

## Backlog (P2)
- Online ordering / delivery
- Loyalty program
- Photo upload from guests
- Blog / Şəki cuisine stories
