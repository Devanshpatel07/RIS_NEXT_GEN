import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import { courses, findCourseByIdOrSlug } from '../src/data/courses.js';
import { computeCartTotals, DISCOUNT_PERCENT, formatINR } from '../src/data/pricingConfig.js';

// In-memory store for serverless / test runtimes where local disk isn't persistent
const memoryStore = {
  demos: [],
  orders: new Map(),
};

/**
 * Safely parse JSON request body across Vercel Serverless, Express, and Vite Connect.
 */
export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {};
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(new Error(`Invalid JSON payload: ${err.message}`));
      }
    });
    req.on('error', reject);
  });
}

export function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

function normalizePhoneDigits(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

function isValidPhone(phone) {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').replace(/["'\s]/g, '');
  if (!user || !pass || pass === 'abcdefghijklmnop' || pass === 'your_16_char_app_password') {
    return null;
  }

  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const isDirectSsl = process.env.SMTP_SECURE === 'true' && port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: isDirectSsl,
    auth: { user, pass },
    tls: { rejectUnauthorized: false },
  });
}

function tryPersistJsonRecord(relativeFilePath, record) {
  // Never crash in serverless read-only environments like Vercel (/var/task)
  if (process.env.VERCEL === '1') {
    return false;
  }
  try {
    const absPath = path.resolve(process.cwd(), relativeFilePath);
    const dir = path.dirname(absPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    let existing = [];
    if (fs.existsSync(absPath)) {
      existing = JSON.parse(fs.readFileSync(absPath, 'utf-8') || '[]');
    }
    existing.unshift(record);
    fs.writeFileSync(absPath, JSON.stringify(existing, null, 2));
    return true;
  } catch {
    return false;
  }
}

async function tryForwardToGoogleSheets(type, record) {
  const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
  if (!webhookUrl) return false;
  try {
    const resp = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, ...record }),
    });
    return resp.ok;
  } catch {
    return false;
  }
}

/**
 * Validate and store a Free Demo booking submission.
 */
export async function processDemoBooking(payload) {
  const name = String(payload?.name || payload?.fullName || '').trim();
  const email = String(payload?.email || '').trim();
  const phone = String(payload?.phone || '').trim();
  const courseInput = String(payload?.course || payload?.courseId || '').trim();

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your full name (at least 2 characters).';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!isValidPhone(phone)) errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  if (!courseInput) errors.course = 'Please select a course for your free demo.';

  if (Object.keys(errors).length > 0) {
    return { status: 400, body: { success: false, error: Object.values(errors)[0], errors } };
  }

  const matchedCourse = findCourseByIdOrSlug(courseInput) || courses.find((c) => c.title.toLowerCase() === courseInput.toLowerCase());
  const courseTitle = matchedCourse ? matchedCourse.title : courseInput;
  const courseId = matchedCourse ? matchedCourse.id : courseInput;

  const demoId = `DEMO-${Date.now().toString().slice(-6)}`;
  const booking = {
    id: demoId,
    name,
    email,
    phone,
    courseId,
    course: courseTitle,
    source: String(payload?.source || 'website'),
    createdAt: new Date().toISOString(),
  };

  memoryStore.demos.unshift(booking);
  const persistedLocal = tryPersistJsonRecord('server/data/demos.json', booking);
  const forwardedSheet = await tryForwardToGoogleSheets('free_demo', booking);

  let emailed = false;
  const transporter = createTransporter();
  if (transporter) {
    try {
      const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
      await Promise.all([
        transporter.sendMail({
          from: `"RIS NextGen Demo Desk" <${process.env.SMTP_USER}>`,
          to: adminEmail,
          replyTo: email,
          subject: `[Free Demo Booking] ${name} — ${courseTitle}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d8e8f8; border-radius: 12px;">
              <h2 style="color: #0B3A8C; margin-top: 0;">New Free Demo Session Booking</h2>
              <p><strong>Demo ID:</strong> ${escapeHtml(demoId)}</p>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
              <p><strong>Selected Course:</strong> ${escapeHtml(courseTitle)}</p>
              <p><strong>Submitted At:</strong> ${escapeHtml(booking.createdAt)}</p>
            </div>
          `,
        }),
        transporter.sendMail({
          from: `"RIS NextGen Admissions" <${process.env.SMTP_USER}>`,
          to: email,
          subject: `Free Demo Confirmed: ${courseTitle} — RIS NextGen`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d8e8f8; border-radius: 12px;">
              <h2 style="color: #0B3A8C; margin-top: 0;">Your Free Demo Request is Confirmed!</h2>
              <p>Hi <strong>${escapeHtml(name)}</strong>,</p>
              <p>Thank you for booking a free live demo session for <strong>${escapeHtml(courseTitle)}</strong> (Reference: <code>${escapeHtml(demoId)}</code>).</p>
              <p>Our academic counselor will contact you on <strong>${escapeHtml(phone)}</strong> with the live session link and syllabus walkthrough.</p>
            </div>
          `,
        }),
      ]);
      emailed = true;
    } catch (err) {
      console.error('[DEMO EMAIL ERROR]', err.message);
    }
  }

  return {
    status: 200,
    body: {
      success: true,
      demoId,
      booking,
      channels: { localFile: persistedLocal, googleSheet: forwardedSheet, email: emailed },
      message: 'Free demo request confirmed! Our academic team will share your session link shortly.',
    },
  };
}

/**
 * Create a Razorpay Order strictly recalculating discounted amounts server-side from courseIds.
 */
export async function processCreateRazorpayOrder(payload) {
  const rawCourseIds = Array.isArray(payload?.courseIds) ? payload.courseIds : [];
  const uniqueIds = [...new Set(rawCourseIds.map((id) => String(id).trim()).filter(Boolean))];
  const customer = {
    name: String(payload?.customer?.name || '').trim(),
    email: String(payload?.customer?.email || '').trim(),
    phone: String(payload?.customer?.phone || '').trim(),
  };

  if (uniqueIds.length === 0) {
    return { status: 400, body: { success: false, error: 'Your cart is empty. Select at least one course.' } };
  }

  const resolvedCourses = [];
  for (const cid of uniqueIds) {
    const course = findCourseByIdOrSlug(cid);
    if (!course) {
      return { status: 400, body: { success: false, error: `Invalid course ID: ${cid}` } };
    }
    resolvedCourses.push(course);
  }

  if (customer.name.length < 2) {
    return { status: 400, body: { success: false, error: 'Please enter your full name before checkout.' } };
  }
  if (!isValidEmail(customer.email)) {
    return { status: 400, body: { success: false, error: 'Please enter a valid email address.' } };
  }
  if (!isValidPhone(customer.phone)) {
    return { status: 400, body: { success: false, error: 'Please enter a valid 10 to 15 digit phone number.' } };
  }

  const summary = computeCartTotals(resolvedCourses);
  const amountInRupees = summary.grandTotal;
  const amountInPaise = amountInRupees * 100;

  if (amountInPaise <= 0) {
    return { status: 400, body: { success: false, error: 'Calculated order amount must be greater than zero.' } };
  }

  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const allowMockMode = process.env.RAZORPAY_MOCK_MODE === 'true';

  if (!keyId || !keySecret) {
    if (!allowMockMode) {
      return {
        status: 503,
        body: {
          success: false,
          code: 'RAZORPAY_NOT_CONFIGURED',
          error: 'Razorpay payment gateway keys are not configured on the server. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.',
        },
      };
    }

    const mockOrderId = `order_mock_${Date.now()}`;
    const orderRecord = {
      orderId: mockOrderId,
      receipt: `rcpt_${Date.now()}`,
      amount: amountInPaise,
      amountInRupees,
      currency: 'INR',
      discountPercent: DISCOUNT_PERCENT,
      courseIds: resolvedCourses.map((c) => c.id),
      courses: summary.items.map((item) => ({
        id: item.id,
        title: item.title,
        originalPrice: item.originalPrice,
        discountedPrice: item.discountedPrice,
      })),
      customer,
      status: 'created',
      mock: true,
      createdAt: new Date().toISOString(),
    };
    memoryStore.orders.set(mockOrderId, orderRecord);

    return {
      status: 200,
      body: {
        success: true,
        orderId: mockOrderId,
        amount: amountInPaise,
        amountInRupees,
        currency: 'INR',
        keyId: keyId || 'rzp_test_mock_mode',
        mockMode: true,
        summary: {
          subtotal: summary.subtotal,
          totalDiscount: summary.totalDiscount,
          grandTotal: summary.grandTotal,
          discountPercent: DISCOUNT_PERCENT,
        },
        courses: orderRecord.courses,
      },
    };
  }

  const receipt = `ris_${Date.now()}`;
  const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt,
        notes: {
          courseIds: resolvedCourses.map((c) => c.id).join(','),
          discountPercent: String(DISCOUNT_PERCENT),
          customerName: customer.name,
          customerEmail: customer.email,
        },
      }),
    });

    const rzpData = await rzpResponse.json();
    if (!rzpResponse.ok || !rzpData.id) {
      return {
        status: rzpResponse.status || 502,
        body: {
          success: false,
          error: rzpData?.error?.description || 'Failed to create Razorpay order.',
        },
      };
    }

    const orderRecord = {
      orderId: rzpData.id,
      receipt,
      amount: rzpData.amount,
      amountInRupees,
      currency: rzpData.currency || 'INR',
      discountPercent: DISCOUNT_PERCENT,
      courseIds: resolvedCourses.map((c) => c.id),
      courses: summary.items.map((item) => ({
        id: item.id,
        title: item.title,
        originalPrice: item.originalPrice,
        discountedPrice: item.discountedPrice,
      })),
      customer,
      status: 'created',
      createdAt: new Date().toISOString(),
    };
    memoryStore.orders.set(rzpData.id, orderRecord);

    return {
      status: 200,
      body: {
        success: true,
        orderId: rzpData.id,
        amount: rzpData.amount,
        amountInRupees,
        currency: rzpData.currency || 'INR',
        keyId,
        summary: {
          subtotal: summary.subtotal,
          totalDiscount: summary.totalDiscount,
          grandTotal: summary.grandTotal,
          discountPercent: DISCOUNT_PERCENT,
        },
        courses: orderRecord.courses,
      },
    };
  } catch (err) {
    return {
      status: 502,
      body: {
        success: false,
        error: `Unable to reach Razorpay API: ${err.message}`,
      },
    };
  }
}

/**
 * Verify Razorpay HMAC SHA256 payment signature on the server and mark order paid.
 */
export async function processVerifyRazorpayPayment(payload) {
  const razorpayOrderId = String(payload?.razorpay_order_id || '').trim();
  const razorpayPaymentId = String(payload?.razorpay_payment_id || '').trim();
  const razorpaySignature = String(payload?.razorpay_signature || '').trim();
  const rawCourseIds = Array.isArray(payload?.courseIds) ? payload.courseIds : [];
  const customer = payload?.customer || {};

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return {
      status: 400,
      body: {
        verified: false,
        status: 'failed',
        error: 'Missing Razorpay payment verification parameters.',
      },
    };
  }

  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const allowMockMode = process.env.RAZORPAY_MOCK_MODE === 'true';
  const effectiveSecret = keySecret || (allowMockMode ? 'mock_secret_for_local_testing' : '');

  if (!effectiveSecret) {
    return {
      status: 503,
      body: {
        verified: false,
        status: 'failed',
        error: 'Server payment secret is not configured.',
      },
    };
  }

  const expectedSignature = crypto
    .createHmac('sha256', effectiveSecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  const sigBuffer = Buffer.from(razorpaySignature, 'utf8');
  const expectedBuffer = Buffer.from(expectedSignature, 'utf8');
  const isSignatureValid =
    sigBuffer.length === expectedBuffer.length && crypto.timingSafeEqual(sigBuffer, expectedBuffer);

  if (!isSignatureValid) {
    return {
      status: 400,
      body: {
        verified: false,
        status: 'failed',
        orderId: razorpayOrderId,
        paymentId: razorpayPaymentId,
        error: 'Invalid Razorpay payment signature (HMAC SHA256 mismatch).',
      },
    };
  }

  // Recompute canonical paid courses and server-side total
  const storedOrder = memoryStore.orders.get(razorpayOrderId);
  const courseIds = storedOrder?.courseIds?.length ? storedOrder.courseIds : rawCourseIds;
  const resolvedCourses = courseIds.map((id) => findCourseByIdOrSlug(id)).filter(Boolean);
  const summary = computeCartTotals(resolvedCourses);

  const paidRecord = {
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    status: 'paid',
    amountInRupees: storedOrder?.amountInRupees ?? summary.grandTotal,
    amountInPaise: storedOrder?.amount ?? summary.grandTotal * 100,
    discountPercent: DISCOUNT_PERCENT,
    courses: summary.items.map((item) => ({
      id: item.id,
      slug: item.slug,
      title: item.title,
      originalPrice: item.originalPrice,
      discountedPrice: item.discountedPrice,
    })),
    customer: storedOrder?.customer || {
      name: String(customer.name || ''),
      email: String(customer.email || ''),
      phone: String(customer.phone || ''),
    },
    paidAt: new Date().toISOString(),
  };

  memoryStore.orders.set(razorpayOrderId, paidRecord);
  tryPersistJsonRecord('server/data/orders.json', paidRecord);
  await tryForwardToGoogleSheets('razorpay_paid_order', paidRecord);

  const transporter = createTransporter();
  if (transporter && paidRecord.customer?.email) {
    try {
      const courseListHtml = paidRecord.courses
        .map((c) => `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(formatINR(c.discountedPrice))}</li>`)
        .join('');
      await transporter.sendMail({
        from: `"RIS NextGen Admissions" <${process.env.SMTP_USER}>`,
        to: paidRecord.customer.email,
        bcc: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        subject: `Enrollment Confirmed (${razorpayPaymentId}) — RIS NextGen`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d8e8f8; border-radius: 12px;">
            <h2 style="color: #0B3A8C;">Payment Verified & Enrollment Confirmed</h2>
            <p>Dear <strong>${escapeHtml(paidRecord.customer.name || 'Learner')}</strong>,</p>
            <p>Your payment of <strong>${escapeHtml(formatINR(paidRecord.amountInRupees))}</strong> has been verified.</p>
            <p><strong>Order ID:</strong> ${escapeHtml(razorpayOrderId)}<br/><strong>Payment ID:</strong> ${escapeHtml(razorpayPaymentId)}</p>
            <ul>${courseListHtml}</ul>
          </div>
        `,
      });
    } catch (err) {
      console.error('[ORDER EMAIL ERROR]', err.message);
    }
  }

  return {
    status: 200,
    body: {
      verified: true,
      status: 'paid',
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      amountInRupees: paidRecord.amountInRupees,
      discountPercent: DISCOUNT_PERCENT,
      courses: paidRecord.courses,
      paidAt: paidRecord.paidAt,
    },
  };
}

/**
 * Contact inquiry handler (reused across Vercel, Express, Vite dev).
 */
export async function processContactInquiry(payload) {
  const fullName = String(payload?.fullName || payload?.name || '').trim();
  const email = String(payload?.email || '').trim();
  const phone = String(payload?.phone || '').trim();
  const inquiryType = String(payload?.inquiryType || 'General Inquiry').trim();
  const message = String(payload?.message || '').trim();

  if (fullName.length < 2 || !isValidEmail(email) || !isValidPhone(phone)) {
    return {
      status: 400,
      body: { success: false, error: 'Please provide a valid full name, email address, and phone number.' },
    };
  }

  const record = {
    id: `INQ-${Date.now().toString().slice(-6)}`,
    fullName,
    email,
    phone,
    inquiryType,
    message,
    createdAt: new Date().toISOString(),
  };

  tryPersistJsonRecord('server/data/contacts.json', record);
  await tryForwardToGoogleSheets('contact_inquiry', record);

  const transporter = createTransporter();
  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"RIS NextGen Contact Form" <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        replyTo: email,
        subject: `[Contact Inquiry] ${fullName} — ${inquiryType}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d8e8f8; border-radius: 12px;">
            <h2 style="color: #0B3A8C; margin-top: 0;">New Academic Callback Request</h2>
            <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
            <p><strong>Message:</strong><br/>${escapeHtml(message || 'No additional message provided.')}</p>
          </div>
        `,
      });
    } catch (err) {
      console.error('[CONTACT EMAIL ERROR]', err.message);
    }
  }

  return {
    status: 200,
    body: { success: true, inquiryId: record.id, message: 'Inquiry received. Admissions team notified.' },
  };
}

/**
 * Cohort reservation handler.
 */
export async function processReservation(payload) {
  const fullName = String(payload?.fullName || '').trim();
  const email = String(payload?.email || '').trim();
  const phone = String(payload?.phone || '').trim();

  if (fullName.length < 2 || !isValidEmail(email) || !isValidPhone(phone)) {
    return { status: 400, body: { success: false, error: 'Missing or invalid mandatory fields: name, email, or phone.' } };
  }

  const course = findCourseByIdOrSlug(payload?.courseId) || courses[0];
  const reservationId = `RSV-2026-${Date.now().toString().slice(-4)}`;
  const record = {
    id: reservationId,
    courseId: course.id,
    courseTitle: course.title,
    fullName,
    email,
    phone,
    batchId: String(payload?.batchId || 'batch-1'),
    batchLabel: String(payload?.batchLabel || 'Batch 1'),
    batchDate: String(payload?.batchDate || '21 November 2026'),
    fee: course.price,
    reservedAt: new Date().toISOString(),
  };

  tryPersistJsonRecord('server/data/reservations.json', record);
  await tryForwardToGoogleSheets('reservation', record);

  const transporter = createTransporter();
  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"RIS NextGen Portal" <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
        replyTo: email,
        subject: `[New Seat Reservation] ${fullName} — ${course.title}`,
        html: `<p>New seat reservation <strong>${escapeHtml(reservationId)}</strong> by ${escapeHtml(fullName)} (${escapeHtml(email)}, ${escapeHtml(phone)}) for ${escapeHtml(course.title)} (${escapeHtml(formatINR(course.price))}).</p>`,
      });
    } catch (err) {
      console.error('[RESERVATION EMAIL ERROR]', err.message);
    }
  }

  return {
    status: 200,
    body: {
      success: true,
      reservationId,
      batchDate: record.batchDate,
      batchLabel: record.batchLabel,
      message: 'Reservation recorded successfully.',
    },
  };
}

/**
 * Career application handlers.
 */
export function processCareerApply(payload) {
  const newApp = {
    ...payload,
    id: `APP-2026-${Date.now().toString().slice(-4)}`,
    status: 'Submitted',
    submittedAt: new Date().toISOString(),
  };
  tryPersistJsonRecord('src/data/applications.json', newApp);
  return { status: 200, body: { success: true, applicationId: newApp.id, application: newApp } };
}

export function processGetCareerApplications() {
  try {
    const appsPath = path.resolve(process.cwd(), 'src/data/applications.json');
    if (fs.existsSync(appsPath)) {
      const apps = JSON.parse(fs.readFileSync(appsPath, 'utf-8') || '[]');
      return { status: 200, body: apps };
    }
  } catch {
    // ignore
  }
  return { status: 200, body: [] };
}

export function processAuthLogin(payload) {
  const email = String(payload?.email || '').trim();
  if (!isValidEmail(email)) {
    return { status: 400, body: { success: false, error: 'Valid email required.' } };
  }
  return {
    status: 200,
    body: {
      success: true,
      user: {
        id: `usr-${Date.now()}`,
        email,
        name: email.split('@')[0],
        role: 'Learner',
        enrolledCourses: ['cyber-defense-01', 'ai-ml-02', 'java-core-adv-13'],
      },
    },
  };
}
