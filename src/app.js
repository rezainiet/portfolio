import { notFoundError } from './http/errors.js';
import { sendError } from './http/responses.js';
import { parseJsonBody } from './middleware/bodyParser.js';
import { applySecurityHeaders } from './middleware/securityHeaders.js';
import { routes } from './routes/index.js';

export const createApp = ({ config, logger }) => async (request, response) => {
  applySecurityHeaders(response);

  try {
    const url = new URL(request.url, `http://${request.headers.host ?? 'localhost'}`);
    const route = routes.find((candidate) => candidate.method === request.method && candidate.path === url.pathname);

    if (!route) {
      throw notFoundError(url.pathname);
    }

    const body = await parseJsonBody(request, config.requestBodyLimit);
    await route.handler({ request, response, body, query: url.searchParams, logger });
  } catch (error) {
    if (!error.statusCode || error.statusCode >= 500) {
      logger.error('Request failed', { message: error.message });
    }

    sendError(response, error);
  }
};
