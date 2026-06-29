const allowedEnvironments = new Set(['development', 'test', 'production']);

const toInteger = (value, name) => {
  if (!/^\d+$/.test(value)) {
    throw new Error(`${name} must be a positive integer`);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer`);
  }

  return parsed;
};

export const loadConfig = (environment = process.env) => {
  const nodeEnv = environment.NODE_ENV ?? 'development';
  if (!allowedEnvironments.has(nodeEnv)) {
    throw new Error('NODE_ENV must be development, test, or production');
  }

  const port = toInteger(environment.PORT ?? '3000', 'PORT');
  const databaseUrl = environment.DATABASE_URL ?? '';

  if (nodeEnv === 'production' && databaseUrl.trim() === '') {
    throw new Error('DATABASE_URL is required in production');
  }

  return Object.freeze({
    nodeEnv,
    port,
    databaseUrl,
    requestBodyLimit: environment.REQUEST_BODY_LIMIT ?? '1mb',
    shutdownTimeoutMs: toInteger(environment.SHUTDOWN_TIMEOUT_MS ?? '10000', 'SHUTDOWN_TIMEOUT_MS'),
  });
};
