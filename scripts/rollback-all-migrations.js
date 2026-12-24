const database = require('../app/config/database');
const { logger } = require('../app/infrastructure/logging/logger');

async function runMigrations() {
  try {
    await database.connect();
    logger.info('Database connected successfully');

    await database.rollbackMigration();
    logger.info('Migrations roll-back successfully');

    process.exit(0);
  } catch (error) {
    logger.error('Migration or database object initialization failed:');
    logger.error('Error message:', error.message);
    logger.error('Error stack:', error.stack);

    if (error.original) {
      logger.error('Original error:', error.original);
    }

    if (error.sql) {
      logger.error('SQL that caused the error:', error.sql);
    }
    process.exit(1);
  } finally {
    await database.close();
  }
}

runMigrations();
