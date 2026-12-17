import { processGetCareerApplications, sendJson } from '../../server/handlers.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  const result = processGetCareerApplications();
  return sendJson(res, result.status, result.body);
}
