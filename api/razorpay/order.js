import { processCreateRazorpayOrder, readJsonBody, sendJson } from '../../server/handlers.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed' });
  }
  try {
    const body = await readJsonBody(req);
    const result = await processCreateRazorpayOrder(body);
    return sendJson(res, result.status, result.body);
  } catch (err) {
    return sendJson(res, 400, { success: false, error: err.message });
  }
}
