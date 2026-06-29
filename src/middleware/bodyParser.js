import { AppError } from '../http/errors.js';

const parseLimit = (limit) => {
  const match = /^(\d+)(kb|mb|b)$/i.exec(limit);
  if (!match) return 1024 * 1024;

  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  if (unit === 'mb') return amount * 1024 * 1024;
  if (unit === 'kb') return amount * 1024;
  return amount;
};

export const parseJsonBody = async (request, limit) => {
  if (!['POST', 'PUT', 'PATCH'].includes(request.method)) return undefined;

  const chunks = [];
  let size = 0;
  const maxSize = parseLimit(limit);

  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxSize) {
      throw new AppError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large');
    }
    chunks.push(chunk);
  }

  if (chunks.length === 0) return undefined;

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new AppError(400, 'INVALID_JSON', 'Request body must be valid JSON');
  }
};
