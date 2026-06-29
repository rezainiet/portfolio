import http from 'node:http';
import { createApp } from './app.js';
import { loadConfig } from './config/env.js';
import { Database } from './db/database.js';
import { logger } from './utils/logger.js';

const config = loadConfig();
const database = new Database({ url: config.databaseUrl, logger });
const server = http.createServer(createApp({ config, logger }));

const shutdown = async (signal) => {
  logger.info('Shutdown signal received', { signal });

  const timeout = setTimeout(() => {
    logger.error('Graceful shutdown timed out');
    process.exit(1);
  }, config.shutdownTimeoutMs);

  server.close(async () => {
    await database.disconnect();
    clearTimeout(timeout);
    logger.info('Shutdown complete');
    process.exit(0);
  });
};

process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

await database.connect();
server.listen(config.port, () => {
  logger.info('Server started', { port: config.port, environment: config.nodeEnv });
});
