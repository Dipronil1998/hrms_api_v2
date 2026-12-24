const database = require('../app/config/database');
const { logger } = require('../app/infrastructure/logging/logger');

async function runMigrations() {
  try {
    await database.connect();
    logger.info('Database connected successfully');

    await database.runMigrations();
    logger.info('Migrations completed successfully');

    await database.initializeDatabaseObjects();
    logger.info('Database object initialization completed successfully');

    process.exit(0);
  } catch (error) {
    console.error(error);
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
  }
}

runMigrations();
