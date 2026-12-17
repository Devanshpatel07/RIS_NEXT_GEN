import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  processAuthLogin,
  processCareerApply,
  processContactInquiry,
  processCreateRazorpayOrder,
  processDemoBooking,
  processGetCareerApplications,
  processReservation,
  processVerifyRazorpayPayment,
} from './handlers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'RIS NextGen Express API', time: new Date().toISOString() });
});

app.post('/api/demo', async (req, res) => {
  const result = await processDemoBooking(req.body);
  res.status(result.status).json(result.body);
});

app.post('/api/razorpay/order', async (req, res) => {
  const result = await processCreateRazorpayOrder(req.body);
  res.status(result.status).json(result.body);
});

app.post('/api/razorpay/verify', async (req, res) => {
  const result = await processVerifyRazorpayPayment(req.body);
  res.status(result.status).json(result.body);
});

app.post('/api/reservations', async (req, res) => {
  const result = await processReservation(req.body);
  res.status(result.status).json(result.body);
});

app.post('/api/contact', async (req, res) => {
  const result = await processContactInquiry(req.body);
  res.status(result.status).json(result.body);
});

app.post('/api/careers/apply', (req, res) => {
  const result = processCareerApply(req.body);
  res.status(result.status).json(result.body);
});

app.get('/api/careers/applications', (_req, res) => {
  const result = processGetCareerApplications();
  res.status(result.status).json(result.body);
});

app.post('/api/auth/login', (req, res) => {
  const result = processAuthLogin(req.body);
  res.status(result.status).json(result.body);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`RIS NextGen API Server active on http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
