const Lwf = require('../../entities/lwf.entity');

class LwfFactory {
  static fromObject(obj) {
    return new Lwf(obj);
  }

  static toObject(lwf) {
    return {
      is_allow_lwf: Boolean(lwf.is_allow_lwf),
    };
  }
}

module.exports = LwfFactory;
