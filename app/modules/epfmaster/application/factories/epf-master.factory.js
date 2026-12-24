const EpfMaster = require('../../entities/epf-master.entity');

class EpfMasterFactory {
  static fromObject(obj) {
    return new EpfMaster(obj);
  }

  static toArrayObject(epfMasters) {
    return epfMasters;
  }
}

module.exports = EpfMasterFactory;
