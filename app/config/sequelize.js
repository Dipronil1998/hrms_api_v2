require('dotenv').config();
const { Sequelize } = require('sequelize');
const { logger } = require('../infrastructure/logging/logger');

const env = process.env.NODE_ENV || 'development';
const config = require('./database.config')[env];

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: process.env.NODE_ENV === 'development' ? (msg) => logger.debug(msg) : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

module.exports = sequelize;
