/**
 * Web3Forms submission and contact validation helper for all RIS NextGen forms.
 * Uses multipart FormData submission so no backend SMTP server is required.
 */

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export const WEB3FORMS_ACCESS_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY) ||
  'd47e2f66-2795-43c6-8500-a4bc3d757c75';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate standard contact fields used across inquiry, demo, enrollment, and career forms.
 * Returns field-level errors and a combined firstError message when invalid.
 */
export function validateContactFields({ name = '', email = '', phone = '' }) {
  const errors = {};
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const phoneDigits = String(phone).replace(/[^\d]/g, '');

  if (cleanName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-15 digit phone or WhatsApp number.';
  }

  const firstError = errors.name || errors.email || errors.phone || '';
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    firstError,
  };
}

/**
 * Submit a website form payload directly to Web3Forms using FormData.
 */
export async function submitToWeb3Forms({
  formType,
  subject,
  name,
  email,
  phone,
  message = '',
  fields = {},
}) {
  const formData = new FormData();
  formData.append('access_key', WEB3FORMS_ACCESS_KEY);
  formData.append('from_name', 'RIS NextGen Website');
  formData.append('subject', subject || `RIS NextGen — ${formType || 'Website Inquiry'}`);

  if (formType) formData.append('form_type', String(formType));
  if (name) formData.append('name', String(name).trim());
  if (email) {
    const cleanEmail = String(email).trim();
    formData.append('email', cleanEmail);
    formData.append('replyto', cleanEmail);
  }
  if (phone) formData.append('phone', String(phone).trim());
  if (message) formData.append('message', String(message).trim());

  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      formData.append(key, String(value));
    }
  });

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();

    if (!response.ok || !data?.success) {
      return {
        success: false,
        error: data?.message || 'Unable to submit the form right now. Please try again.',
      };
    }

    return {
      success: true,
      message: data.message || 'Success!',
      data,
    };
  } catch {
    return {
      success: false,
      error: 'Network error while sending your submission. Please check your connection and try again.',
    };
  }
}
