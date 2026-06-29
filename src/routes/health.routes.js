import { sendJson } from '../http/responses.js';

export const healthRoutes = [
  {
    method: 'GET',
    path: '/health',
    handler: ({ response }) => sendJson(response, 200, { status: 'ok' }),
  },
];
