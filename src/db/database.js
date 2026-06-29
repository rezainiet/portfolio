export class Database {
  constructor({ url, logger }) {
    this.url = url;
    this.logger = logger;
    this.connected = false;
  }

  async connect() {
    if (!this.url) {
      this.logger.info('Database connection skipped because DATABASE_URL is not configured');
      return;
    }

    this.connected = true;
    this.logger.info('Database connection configured');
  }

  async disconnect() {
    if (!this.connected) return;

    this.connected = false;
    this.logger.info('Database connection closed');
  }
}
