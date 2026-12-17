import { sendJson } from '../server/handlers.js';

export default function handler(req, res) {
  return sendJson(res, 200, {
    status: 'ok',
    service: 'RIS NextGen Serverless API',
    time: new Date().toISOString(),
  });
}
