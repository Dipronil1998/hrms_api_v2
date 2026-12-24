const database = require('../app/config/database');
const { logger } = require('../app/infrastructure/logging/logger');

async function checkMigrations() {
  try {
    await database.connect();
    const hasPendingChanges = await database.checkMigrationStatus();

    if (hasPendingChanges) {
      logger.warn(
        'There are pending database migrations or database object changes. Please run migrations before deploying.'
      );
      process.exit(1);
    } else {
      logger.info('No pending migrations or database object changes. Safe to deploy.');
      process.exit(0);
    }
  } catch (error) {
    logger.error('Migration check failed:', error);
    process.exit(1);
  }
}

checkMigrations();
