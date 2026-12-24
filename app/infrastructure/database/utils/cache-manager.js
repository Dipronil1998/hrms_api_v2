const NodeCache = require('node-cache');
const { logger } = require('../../logging/logger');

class CacheManager {
  constructor(options = {}) {
    this.cache = new NodeCache({
      stdTTL: options.ttl || 300,
      checkperiod: options.checkperiod || 60,
      useClones: false,
    });

    this.cache.on('expired', (key, _value) => {
      logger.debug('Cache expired:', { key });
    });
  }

  get(key) {
    return this.cache.get(key);
  }

  set(key, value, ttl) {
    return this.cache.set(key, value, ttl);
  }

  del(key) {
    return this.cache.del(key);
  }

  flush() {
    return this.cache.flushAll();
  }

  getStats() {
    return this.cache.getStats();
  }
}

module.exports = CacheManager;
