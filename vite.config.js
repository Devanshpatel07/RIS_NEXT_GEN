import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import {
  processAuthLogin,
  processCareerApply,
  processContactInquiry,
  processCreateRazorpayOrder,
  processDemoBooking,
  processGetCareerApplications,
  processReservation,
  processVerifyRazorpayPayment,
  readJsonBody,
  sendJson,
} from './server/handlers.js';

// Load server-side env vars for dev middleware without exposing secrets to client
dotenv.config();
dotenv.config({ path: path.resolve('server/.env') });

// Plugin to ensure paths with '#' (like Windows 'E:/C#/risnext') load reliably in dev server
const fixHashPathPlugin = () => ({
  name: 'fix-hash-path',
  enforce: 'pre',
  load(id) {
    const cleanId = id.split('?')[0];
    const isBinaryAsset = /\.(png|jpe?g|gif|webp|ico|bmp|tiff|woff2?|eot|ttf|otf|mp4|webm|wav|mp3)$/i.test(cleanId);
    if (isBinaryAsset) {
      return;
    }
    if (cleanId.includes('#') && fs.existsSync(cleanId)) {
      try {
        if (fs.statSync(cleanId).isFile()) {
          return fs.readFileSync(cleanId, 'utf-8');
        }
      } catch {
        // ignore and let next plugin handle
      }
    }
  },
});

// Unified local dev API middleware mirroring Vercel Serverless Functions
const backendApiPlugin = () => ({
  name: 'backend-api-plugin',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const urlPath = (req.url || '').split('?')[0];
      if (!urlPath.startsWith('/api/')) {
        return next();
      }

      try {
        if (urlPath === '/api/health' && req.method === 'GET') {
          return sendJson(res, 200, { status: 'ok', service: 'RIS NextGen Dev API' });
        }
        if (urlPath === '/api/demo' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = await processDemoBooking(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/razorpay/order' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = await processCreateRazorpayOrder(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/razorpay/verify' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = await processVerifyRazorpayPayment(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/contact' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = await processContactInquiry(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/reservations' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = await processReservation(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/careers/apply' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = processCareerApply(body);
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/careers/applications' && req.method === 'GET') {
          const result = processGetCareerApplications();
          return sendJson(res, result.status, result.body);
        }
        if (urlPath === '/api/auth/login' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const result = processAuthLogin(body);
          return sendJson(res, result.status, result.body);
        }
      } catch (err) {
        return sendJson(res, 500, { success: false, error: err.message });
      }

      return next();
    });
  },
});

export default defineConfig({
  envPrefix: ['VITE_', 'NEXT_PUBLIC_SITE_URL'],
  plugins: [
    fixHashPathPlugin(),
    backendApiPlugin(),
    tailwindcss(),
    react(),
  ],
  server: {
    fs: {
      strict: false,
    },
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
        },
      },
    },
  },
});
