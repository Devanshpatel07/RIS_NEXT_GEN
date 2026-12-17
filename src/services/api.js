// RIS NextGen - API Client Service
// Connects frontend to Vercel Serverless / Express / Vite dev endpoints (/api/*).

import { DatabaseService } from './db.js';
import { submitToWeb3Forms } from './web3forms.js';

async function safeParseJson(response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Non-JSON response received from API endpoint');
  }
  return response.json();
}

async function postBackendOptional(endpoint, payload) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await safeParseJson(response);
    if (response.status === 400) {
      return { validationFailed: true, error: data.error, errors: data.errors };
    }
    if (response.ok) {
      return { ok: true, data };
    }
  } catch {
    // Optional backend endpoint may be unavailable in static/preview deployments
  }
  return { ok: false, data: null };
}

export const ApiService = {
  // Free Demo Booking API (Web3Forms + optional backend/local persistence)
  async bookFreeDemo(demoData) {
    const [web3Res, backendRes] = await Promise.all([
      submitToWeb3Forms({
        formType: 'Free Demo Booking',
        subject: `RIS NextGen — Free Demo Booking (${demoData.course})`,
        name: demoData.name,
        email: demoData.email,
        phone: demoData.phone,
        message: `Course: ${demoData.course}${demoData.source ? ` | Source: ${demoData.source}` : ''}`,
        fields: {
          course: demoData.course,
          course_id: demoData.courseId,
          source: demoData.source,
        },
      }),
      postBackendOptional('/api/demo', demoData),
    ]);

    if (backendRes.validationFailed) {
      return {
        success: false,
        error: backendRes.error || 'Unable to submit demo request.',
        errors: backendRes.errors,
      };
    }

    if (!web3Res.success) {
      return { success: false, error: web3Res.error };
    }

    const saved = DatabaseService.saveDemoBooking(backendRes.data?.booking || demoData);
    return {
      success: true,
      ...(backendRes.data || {}),
      demoId: backendRes.data?.demoId || saved.id,
      booking: backendRes.data?.booking || saved,
      message: web3Res.message || 'Free demo request submitted successfully!',
    };
  },

  // Razorpay Order Creation (Task 3c — server recalculates price from courseIds)
  async createRazorpayOrder(courseIds, customer) {
    const response = await fetch('/api/razorpay/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseIds, customer }),
    });
    const data = await safeParseJson(response);
    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Could not initialize payment order.');
    }
    return data;
  },

  // Razorpay HMAC SHA256 Signature Verification (Task 3c)
  async verifyRazorpayPayment(verificationPayload) {
    const response = await fetch('/api/razorpay/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(verificationPayload),
    });
    const data = await safeParseJson(response);
    if (!response.ok || !data.verified) {
      throw new Error(data.error || 'Payment verification failed.');
    }
    DatabaseService.savePaidOrder(data);
    return data;
  },

  // Contact & Callback Inquiry API (Web3Forms + optional backend persistence)
  async submitContactInquiry(contactData) {
    const [web3Res, backendRes] = await Promise.all([
      submitToWeb3Forms({
        formType: 'Contact / Academic Counseling Inquiry',
        subject: `RIS NextGen — ${contactData.inquiryType || 'Contact Inquiry'}`,
        name: contactData.fullName,
        email: contactData.email,
        phone: contactData.phone,
        message: contactData.message || 'Callback requested via website form.',
        fields: {
          inquiry_type: contactData.inquiryType,
          course: contactData.courseTitle,
          experience: contactData.experience,
          preferred_channel: contactData.preferredChannel,
          receive_syllabus:
            contactData.receiveSyllabus !== undefined ? String(contactData.receiveSyllabus) : undefined,
        },
      }),
      postBackendOptional('/api/contact', contactData),
    ]);

    if (backendRes.validationFailed) {
      return { success: false, error: backendRes.error || 'Unable to submit inquiry.' };
    }

    if (!web3Res.success) {
      return { success: false, error: web3Res.error };
    }

    return {
      success: true,
      ...(backendRes.data || {}),
      inquiryId: backendRes.data?.inquiryId || `INQ-${Date.now().toString().slice(-6)}`,
      message: web3Res.message || 'Inquiry submitted successfully!',
    };
  },

  // Career Applications API (Web3Forms + optional backend/local persistence)
  async submitCareerApplication(applicationData) {
    const [web3Res, backendRes] = await Promise.all([
      submitToWeb3Forms({
        formType: 'Career / Faculty Application',
        subject: `RIS NextGen Career Application — ${applicationData.opportunity} (${applicationData.fullName})`,
        name: applicationData.fullName,
        email: applicationData.email,
        phone: applicationData.phone,
        message: applicationData.introduction,
        fields: {
          opportunity: applicationData.opportunity,
          technical_expertise: applicationData.expertise,
          experience: applicationData.experience,
          linkedin_url: applicationData.linkedin,
          resume_filename: applicationData.resumeName,
        },
      }),
      postBackendOptional('/api/careers/apply', applicationData),
    ]);

    if (backendRes.validationFailed) {
      return { success: false, error: backendRes.error || 'Unable to submit application.' };
    }

    if (!web3Res.success) {
      return { success: false, error: web3Res.error };
    }

    const saved = DatabaseService.submitApplication({
      ...applicationData,
      id: backendRes.data?.applicationId,
    });
    return {
      success: true,
      ...(backendRes.data || {}),
      applicationId: backendRes.data?.applicationId || saved.id,
      timestamp: saved.submittedAt,
      message: web3Res.message || 'Application submitted successfully!',
    };
  },

  async getCareerApplications() {
    try {
      const response = await fetch('/api/careers/applications');
      if (response.ok) {
        return await safeParseJson(response);
      }
    } catch {
      // Fallback
    }
    return DatabaseService.getApplications();
  },

  // Auth API
  async login(email, password) {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await safeParseJson(response);
        DatabaseService.login(email, password);
        return data;
      }
    } catch {
      // Fallback
    }
    return DatabaseService.login(email, password);
  },

  // Course Cohort Reservations API (Web3Forms + optional backend/local persistence)
  async submitCourseReservation(reservationData) {
    const [web3Res, backendRes] = await Promise.all([
      submitToWeb3Forms({
        formType: 'Cohort Seat Reservation / Counselor Callback',
        subject: `RIS NextGen Cohort Reservation — ${reservationData.courseTitle} (${reservationData.fullName})`,
        name: reservationData.fullName,
        email: reservationData.email,
        phone: reservationData.phone,
        message: `Program: ${reservationData.courseTitle} | Batch: ${reservationData.batchLabel} (${reservationData.batchDate}) | Fee: INR ${reservationData.fee}`,
        fields: {
          course: reservationData.courseTitle,
          course_id: reservationData.courseId,
          batch: `${reservationData.batchLabel} (${reservationData.batchDate})`,
          fee_inr: reservationData.fee,
        },
      }),
      postBackendOptional('/api/reservations', reservationData),
    ]);

    if (backendRes.validationFailed) {
      return { success: false, error: backendRes.error || 'Unable to submit reservation.' };
    }

    if (!web3Res.success) {
      return { success: false, error: web3Res.error };
    }

    const saved = DatabaseService.saveReservation({
      ...reservationData,
      id: backendRes.data?.reservationId,
    });
    return {
      success: true,
      ...(backendRes.data || {}),
      reservationId: backendRes.data?.reservationId || saved.id,
      timestamp: saved.reservedAt,
      batchDate: saved.batchDate,
      batchLabel: saved.batchLabel,
      message: web3Res.message || 'Reservation submitted successfully!',
    };
  },

  async getCourseReservations(batchFilter = 'All') {
    try {
      const response = await fetch(`/api/reservations?batch=${encodeURIComponent(batchFilter)}`);
      if (response.ok) {
        return await safeParseJson(response);
      }
    } catch {
      // Fallback
    }
    return DatabaseService.getReservationsByBatch(batchFilter);
  },
};
