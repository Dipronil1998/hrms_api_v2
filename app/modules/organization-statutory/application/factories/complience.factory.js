const Complience = require('../../entities/complience.entity');

class ComplienceFactory {
  static fromObject(obj) {
    return new Complience(obj);
  }

  static toObject(complience) {
    return {
      nic_code: complience.nic_code.toString(),
      lic_code: complience.lic_code.toString(),
      org_id: complience.org_id,
    };
  }
}

module.exports = ComplienceFactory;
