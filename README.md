# Gomzi factory visit landing page

A standalone React landing page styled after `D:\FG Group\gomzi-life-science-formulation-website`, using the supplied Factory Visit Landing Page Word brief. The reference project is unchanged.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. `/`, `/factory-visit`, and `/visit` serve the landing page in development. Run `npm run build` to produce `dist`, and `npm run preview` to check the production build. For production hosting, configure both named paths to serve `index.html`; `public/_redirects` supplies this for compatible static hosts. To use this inside the existing website, integrate the page and its assets into its `/factory-visit` route and redirect `/visit` to that route.

## Included

- Responsive branded landing page with reference website logo and WebP facility images.
- Sticky header, mobile application bar, factory photo walkthrough, six-step process journey, one-day visit outline, audience guidance, batch area, FAQs and contact footer.
- Three-step application, inline validation, Indian phone validation, per-tab draft recovery, product choices, preferred and alternate dates, consent, optional OTP integration, and direct server-side email delivery.
- First-touch campaign capture in session storage and `dataLayer` events without visitor contact details.
- Testimonials, client logos, verified certification badges, real statistics, videos, phone and WhatsApp are displayed only when configured.
- Reduced-motion support, keyboard-accessible native dialogs, focus restoration, and mobile layouts.

## Content setup

Edit `public/content.json` and rebuild for a production deployment. This file is public: never put API secrets, CRM tokens or provider credentials here.

The visit dates, videos, WhatsApp contact, certifications, numbers and testimonials were unavailable. They intentionally have no invented defaults. The address and email come from the reference project; confirm the factory meeting location before launch. The photos also come from that project and need marketing approval before use as actual factory imagery.

- `whatsappNumber`: verified international digits, for example country code followed by number. Blank uses email contact instead.
- The factory walkthrough is an image-only gallery with selectable photos; it has no video player or video modal.
- The hero uses a static factory image.
- `privacyUrl`, `instagramUrl`, `phone`: approved public destinations.
- `budgetBands`, `quantityBands`: sales-approved arrays of strings. Blank uses visitor-entered estimates.
- `certifications`: `[{ "name": "Approved certification", "image": "/images/approved-logo.webp" }]`.
- `statistics`: `[{ "label": "Approved metric", "value": "Verified number" }]`.
- `testimonials`: `[{ "name": "Approved name", "brand": "Approved brand", "quote": "Approved quote", "video": "/videos/approved.mp4", "poster": "/images/poster.webp", "captions": "/videos/captions.vtt" }]`.
- `clientBrands`: `[{ "name": "Approved brand", "image": "/images/approved-brand.webp" }]`.
- `batches`: approved batch records with `id`, ISO `date`, `capacity`, `seatsLeft`, and `status` (`open` or `closed`). Past dates are hidden; full/closed dates cannot be selected. Avoid manually maintained seat counts in production; use `batchesEndpoint` backed by the booking database.

## Submission and service contracts

Submitting the form sends an application copy to the applicant's email through the existing GLS Gmail SMTP account, `gomzilifescience@gmail.com`. The form reports success only after SMTP accepts the email. This does not save the application in a CRM or notify the GLS team.

The frontend uses `VITE_APPLICATION_ENDPOINT` from the website's `.env`, falling back to `applicationEndpoint` in `public/content.json`. The `/public/v1/factory-visit-application` route is implemented in the local `D:\GCS\Admin\fg-api` project. Deploy that API change before live submissions work. The API uses its `NODEMAILER_GLS_USER`, `NODEMAILER_GLS_PASSWORD`, and `NODEMAILER_GLS_EMAIL` settings; keep them server-side, never in this public frontend or a `VITE_` variable. The API must return an SMTP message ID before the form shows success.

This repository does **not** implement a CRM, admin panel, database, WhatsApp Business account, SMS provider, scheduled reminders, seat reservations, or ad-platform credentials.

Service contracts:

| Content key           | Request / response                                                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `batchesEndpoint`     | `GET` → `{ "batches": [{ "id": "...", "date": "YYYY-MM-DD", "capacity": 8, "seatsLeft": 3, "status": "open" }] }`                                                         |
| `otpSendEndpoint`     | `POST { phone, purpose }` → `{ "challengeId": "..." }`                                                                                                                    |
| `otpVerifyEndpoint`   | `POST { challengeId, phone, code }` → `{ "token": "..." }`                                                                                                                |
| `applicationEndpoint` | `POST` all form fields plus normalized phone, consent, `verificationToken`, `attribution`, and source URL → `{ "applicationId": "..." }` after email provider acceptance |

Use non-2xx responses with `{ "message": "Visitor-safe error" }` on failure. Both OTP endpoints must be configured together. Any future OTP or batch-booking backend must verify tokens, validate inputs, enforce rate limits, and check current batch availability. Approval must reserve a seat atomically; applying alone must not decrement seats.

Lead scoring belongs on the backend/CRM, with editable rules: launch +30/+20/+5/0, investment +30/+15/0 based on approved bands, gym/distributor/existing brand +15, GST or website +10, brand name/logo +5; Hot ≥60, Warm 30–59, Cold <30. The frontend does not make eligibility decisions or claim a score. Implement sales assignment, WhatsApp confirmations, reminder/nurture jobs and admin authentication in the selected existing business services.

## Tracking and launch checks

`window.dataLayer` includes `factory_visit_page_view`, `factory_gallery_viewed`, `factory_photo_selected`, `form_step_1_completed` through `form_step_3_completed`, `form_submitted`, `whatsapp_click`, `email_click`, and `batch_card_click`. Connect approved GTM/GA4/Meta/Google Ads IDs before launch. Video progress (25/50/100), Conversions API, and server-verified Hot application conversions require additional provider/backend integration. No tracking IDs or client contact data are invented or included in the dataLayer.

Before launch: approve copy and media, confirm privacy wording, connect services, test real OTP/CRM/WhatsApp flows, check seat updates, and run Lighthouse on the final host. No Lighthouse or cross-browser score is claimed by the local build.

## Checks

```powershell
npm test
npm run build
```

Tests cover phone/step validation, unavailable batches, alternate dates, consent, campaign capture, and email content. Test the API route separately in `fg-api`.
