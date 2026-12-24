require('dotenv').config();
const dotenv = require('dotenv');

const env = process.env.NODE_ENV || 'development';
const config = require('../../config/database.config')[env];

class ConfigService {
  constructor() {
    dotenv.config();
  }

  get(key) {
    return process.env[key];
  }

  getDBConfig() {
    return {
      user: config.username,
      password: config.password,
      host: config.host,
      database: config.database,
    };
  }

  getEmailConfig() {
    return {
      host: this.get('SMTP_HOST'),
      port: parseInt(this.get('SMTP_PORT'), 10),
      secure: this.get('SMTP_SECURE') === 'true',
      auth: {
        user: this.get('SMTP_USER'),
        pass: this.get('SMTP_PASS'),
      },
    };
  }
}

module.exports = new ConfigService();
