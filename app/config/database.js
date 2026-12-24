const { Sequelize } = require('sequelize');
const { Umzug, SequelizeStorage } = require('umzug');
const fs = require('node:fs');
const path = require('node:path');
const { logger } = require('../infrastructure/logging/logger');
const initModels = require('../../db/init-models');
const sequelize = require('./sequelize');

const models = initModels(sequelize);

const umzug = new Umzug({
  migrations: { glob: './db/migrations/*.js' },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
  params: [sequelize.getQueryInterface(), Sequelize],
  wrapper: (fn) => async (context) => {
    if (fn.length === 2) {
      // Check if it's using the old style with two parameters
      return fn(context.context, context.context.Sequelize);
    }
    if (context.direction === 'down') {
      // For down migrations, use raw query instead of dropTable
      const originalDropTable = context.context.dropTable;
      context.context.dropTable = async (tableName) => {
        await context.context.sequelize.query(`DROP TABLE IF EXISTS "${tableName}" CASCADE;`);
      };
      await fn(context);
      context.context.dropTable = originalDropTable;
    } else {
      await fn(context);
    }
  },
});

const initializeDatabaseObjects = () => {
  const dbObjectsPath = path.join(__dirname, '..', '..', 'db');
  const executionOrder = ['types', 'functions', 'views', 'triggers', 'procedures'];

  return executionOrder.reduce((promise, objectType) => {
    return promise.then(() => {
      const objectPath = path.join(dbObjectsPath, objectType);

      if (fs.existsSync(objectPath)) {
        const files = fs.readdirSync(objectPath).filter((file) => file.endsWith('.sql'));

        return Promise.all(
          files.map((file) => {
            const sql = fs.readFileSync(path.join(objectPath, file), 'utf8');
            return sequelize
              .query(sql)
              .then(() => {
                logger.info(`Executed ${objectType}/${file}`);
              })
              .catch((error) => {
                logger.error(`Error executing ${objectType}/${file}:`, error);
                throw error;
              });
          })
        );
      }
      logger.warn(`Directory not found: ${objectPath}`);
      return Promise.resolve();
    });
  }, Promise.resolve());
};

const db = {
  sequelize,
  Sequelize,
  ...models,
  initializeDatabaseObjects,
};

db.connect = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established successfully.');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    throw error;
  }
};

db.close = async () => {
  try {
    await sequelize.close();
    logger.info('Database connection closed.');
  } catch (error) {
    logger.error('Error closing database connection:', error);
    throw error;
  }
};

db.checkMigrationStatus = async () => {
  const pending = await umzug.pending();
  return pending.length > 0;
};

db.runMigrations = async () => {
  try {
    await umzug.up();
    logger.info('Migrations completed successfully.');
  } catch (error) {
    logger.error('Error running migrations:', error);
    throw error;
  }
};

db.rollbackMigration = async () => {
  try {
    await umzug.down({ to: 0 });
    logger.info('Last migration rolled back successfully.');
  } catch (error) {
    logger.error('Error rolling back migration:', error);
    throw error;
  }
};

db.rollBackLastMigration = async () => {
  try {
    await umzug.down();
    logger.info('Last migration rolled back successfully.');
  } catch (error) {
    logger.error('Error rolling back migration:', error);
    throw error;
  }
};

db.sync = async (force = false) => {
  try {
    await sequelize.sync({ force });
    logger.info(`Database synced${force ? ' (forced)' : ''}.`);
  } catch (error) {
    logger.error('Error syncing database:', error);
    throw error;
  }
};

module.exports = db;
