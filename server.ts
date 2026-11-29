import express from 'express';
import type {Request, Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import {ALL_INDEXABLE_ROUTES} from './src/data/seo.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

interface ContactPayload {
  guestName?: unknown;
  email?: unknown;
  checkInDate?: unknown;
  checkOutDate?: unknown;
  guests?: unknown;
  roomPreference?: unknown;
  message?: unknown;
}

interface StoredEnquiry {
  referenceId: string;
  createdAt: string;
  guestName: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  roomPreference: string;
  message: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlText(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveOrigin(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

function persistEnquiry(record: StoredEnquiry): void {
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  fs.mkdirSync(DATA_DIR, {recursive: true});
  let existing: StoredEnquiry[] = [];
  if (fs.existsSync(ENQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  // Trailing slash & /index.html canonical redirects
  app.use((req, res, next) => {
    if (req.path === '/index.html') {
      return res.redirect(301, '/');
    }
    if (req.path.length > 1 && req.path.endsWith('/') && !req.path.startsWith('/api/')) {
      const target = req.path.replace(/\/+$/, '');
      return res.redirect(301, target);
    }
    next();
  });

  // Contact Enquiry API endpoint
  app.post('/api/contact', (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;
    const guestName = typeof body.guestName === 'string' ? body.guestName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const checkInDate = typeof body.checkInDate === 'string' ? body.checkInDate.trim() : '';
    const checkOutDate = typeof body.checkOutDate === 'string' ? body.checkOutDate.trim() : '';
    const guests = Number(body.guests);
    const roomPreference =
      typeof body.roomPreference === 'string' ? body.roomPreference.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (guestName.length < 2 || guestName.length > 120) {
      return res.status(400).json({error: 'Please enter a valid guest name (2–120 characters).'});
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return res.status(400).json({error: 'Please enter a valid email address.'});
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(checkInDate) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOutDate)) {
      return res.status(400).json({error: 'Please provide valid check-in and check-out dates.'});
    }
    if (checkOutDate <= checkInDate) {
      return res.status(400).json({error: 'Check-out date must be after check-in date.'});
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      return res.status(400).json({error: 'Number of guests must be between 1 and 20.'});
    }
    if (!roomPreference || roomPreference.length > 120) {
      return res.status(400).json({error: 'Please select a valid room preference.'});
    }
    if (message.length < 10 || message.length > 1500) {
      return res.status(400).json({error: 'Message must be between 10 and 1500 characters.'});
    }

    const referenceId = `PBH-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;

    try {
      persistEnquiry({
        referenceId,
        createdAt: new Date().toISOString(),
        guestName,
        email,
        checkInDate,
        checkOutDate,
        guests,
        roomPreference,
        message,
      });
      return res.status(201).json({
        ok: true,
        referenceId,
      });
    } catch {
      return res.status(500).json({
        error: 'Unable to record enquiry right now. Please use WhatsApp Booking or email.',
      });
    }
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    res.type('text/plain');
    res.send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  // Dynamic sitemap.xml
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    const today = new Date().toISOString().slice(0, 10);
    const urls = ALL_INDEXABLE_ROUTES.map((route) => {
      const priority =
        route === '/'
          ? '1.0'
          : route === '/rooms' || route.startsWith('/rooms/')
            ? '0.9'
            : '0.8';
      const changefreq = route === '/' || route === '/rooms' ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${escapeXml(`${origin}${route}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    }).join('\n');

    res.type('application/xml');
    res.send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
  });

  let vite: Awaited<ReturnType<typeof import('vite').createServer>> | undefined;

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        maxAge: '7d',
      }),
    );
  }

  // SSR Catch-All for all pages + accurate 404 status
  app.use('*', async (req: Request, res: Response) => {
    const url = req.originalUrl;
    const origin = resolveOrigin(req);

    try {
      let template: string;
      let renderFn: (
        url: string,
        origin: string,
      ) => {
        html: string;
        headHtml: string;
        title: string;
        description: string;
        statusCode: number;
      };

      if (!isProduction && vite) {
        template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
        template = await vite.transformIndexHtml(url, template);
        const mod = await vite.ssrLoadModule('/src/entry-server.tsx');
        renderFn = mod.render;
      } else {
        const templatePath = fs.existsSync(path.resolve(__dirname, 'dist/server/template.html'))
          ? path.resolve(__dirname, 'dist/server/template.html')
          : path.resolve(__dirname, 'dist/index.html');
        template = fs.readFileSync(templatePath, 'utf8');
        const serverBundlePath = path.resolve(__dirname, 'dist/server/entry-server.mjs');
        const mod = await import(serverBundlePath);
        renderFn = mod.render;
      }

      const rendered = renderFn(url, origin);
      const safeTitle = escapeHtmlText(rendered.title);
      const safeDesc = escapeHtmlText(rendered.description);

      let finalHtml = template
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
        .replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          `<meta name="description" content="${safeDesc}" />`,
        )
        .replace(
          /<meta\s+property="og:title"[\s\S]*?\/>/,
          `<meta property="og:title" content="${safeTitle}" />`,
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta property="og:description" content="${safeDesc}" />`,
        )
        .replace(
          /<meta\s+name="twitter:title"[\s\S]*?\/>/,
          `<meta name="twitter:title" content="${safeTitle}" />`,
        )
        .replace(
          /<meta\s+name="twitter:description"[\s\S]*?\/>/,
          `<meta name="twitter:description" content="${safeDesc}" />`,
        )
        .replace('<!--ssr-head-->', rendered.headHtml)
        .replace('<!--ssr-outlet-->', rendered.html);

      res.status(rendered.statusCode).set({'Content-Type': 'text/html; charset=utf-8'}).end(finalHtml);
    } catch (err) {
      if (vite && err instanceof Error) {
        vite.ssrFixStacktrace(err);
      }
      res.status(500).set({'Content-Type': 'text/plain'}).end('Internal Server Error');
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Palm Beach Hotel server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
