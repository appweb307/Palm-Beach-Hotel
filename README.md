# Palm Beach Hotel, Visakhapatnam — Official Hotel Website

Production-ready, server-side rendered (SSR) React + TypeScript + Express web application for **Palm Beach Hotel, Visakhapatnam**, located on Beach Road near VMRDA VUDA Park.

## Features & Pages

- **15 Complete Indexable Pages + Custom 404**:
  - `/` (Home), `/about`, `/rooms`, `/rooms/:slug` (6 individual room detail pages), `/amenities`, `/dining`, `/activities`, `/attractions` (13 Visakhapatnam landmarks), `/gallery`, `/offers`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/cancellation-policy`, `/sitemap`.
- **Direct WhatsApp Booking & Email Desk**:
  - Pre-filled WhatsApp Booking links across header, homepage, room cards, room detail pages, contact page, desktop floating action, and mobile sticky bottom bar (without displaying the WhatsApp number or telephone call buttons).
  - Validated Stay Enquiry Form (`POST /api/contact`) persisting guest enquiries on the server with unique reference IDs.
- **Live Chat Support**: Non-blocking Tawk.to live chat script loaded globally across all pages.
- **Server-Side Rendering (SSR) & Technical SEO**:
  - Full HTML rendered on the server per route via `server.ts` + `src/entry-server.tsx`.
  - Dynamic per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph & Twitter Card tags, and Schema.org JSON-LD (`Hotel`, `LodgingBusiness`, `WebSite`, `BreadcrumbList`, `ImageGallery`, `FAQPage`).
  - Dynamic `/robots.txt` and `/sitemap.xml` plus accurate HTTP `404` status on unknown URLs.

## Local Development & Production Deployment

### 1. Environment Variables
Copy `.env.example` to `.env` (never commit `.env` or secret keys to GitHub):

```bash
cp .env.example .env
```

Set `APP_URL` to your live production domain (e.g., `https://www.yourhoteldomain.com`) so canonical URLs, Open Graph URLs, and `/sitemap.xml` resolve to your canonical domain.

### 2. Run Locally

```bash
npm install
npm run dev
```

The Express + Vite SSR server runs on `http://localhost:3000`.

### 3. Production Build & Start

```bash
npm run build
npm start
```

---

## Google Search Indexing, Analytics & Local SEO Guide

### 1. Verify Domain in Google Search Console
1. Sign in to **Google Search Console** (`https://search.google.com/search-console`).
2. Click **Add property** and choose **Domain** (recommended, e.g., `yourdomain.com`) or **URL prefix** (`https://www.yourdomain.com/`).
3. For Domain verification, copy the provided `TXT` record and add it to your domain registrar's DNS settings. Click **Verify** once DNS propagates.

### 2. Submit the XML Sitemap
1. After verifying your property and deploying with `APP_URL` configured, open **Sitemaps** in the left sidebar of Google Search Console.
2. Under **Add a new sitemap**, enter `sitemap.xml` (resolving to `https://www.yourdomain.com/sitemap.xml`) and click **Submit**.
3. Confirm the status updates to **Success** and lists all 20 URLs (Home, core pages, and all 6 room detail pages).

### 3. Inspect Important URLs & Request Indexing
1. Use the top **URL inspection** bar in Google Search Console to test key pages (`/`, `/rooms`, `/rooms/ac-suites-loft-room`, `/attractions`, `/contact`).
2. Click **Test Live URL** to verify Googlebot receives rendered HTML (`200 OK`), canonical tags, and valid structured data (`Hotel`, `BreadcrumbList`).
3. Click **Request Indexing** after major content updates. *(Note: Google decides crawl frequency and search ranking independently; indexing and rankings are never guaranteed.)*

### 4. Monitor Indexing & Core Web Vitals
- Review **Indexing → Pages** weekly to ensure no unexpected `404` or `Excluded` issues appear.
- Check **Experience → Core Web Vitals** (LCP, INP, CLS) on mobile and desktop. Images use `loading="lazy"`, explicit dimensions, and minimal render-blocking scripts to support fast First Contentful Paint.
- Validate JSON-LD schemas anytime with Google's **Rich Results Test**.

### 5. Configure Google Analytics 4 (GA4)
1. Create a GA4 Property and Web Data Stream in `https://analytics.google.com`.
2. Add your GA4 Measurement ID (`G-XXXXXXXXXX`) via a tag snippet in `index.html` or Google Tag Manager.
3. Configure custom events for `whatsapp_booking_click` and `contact_enquiry_submit` to measure reservation enquiries cleanly.

### 6. Link Google Business Profile
1. Claim or manage the hotel's listing in **Google Business Profile** (`https://business.google.com`) with the exact consistent NAP (Name, Address: `Beach Road Near Vuda Park, 505, Beach Rd, Kirlampudi Layout, Chinna Waltair, Pandurangapuram, Visakhapatnam, Andhra Pradesh 530017, India`).
2. Set the official website URL on your Google Business Profile to your live domain so Maps users and local searchers land directly on the homepage.
