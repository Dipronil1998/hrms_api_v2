const Gratuity = require('../../entities/gratuity.entity');

class GratuityFactory {
  static fromObject(obj) {
    return new Gratuity(obj);
  }

  static toObject(gratuity) {
    return {
      gratuity_id: gratuity.gratuity_id,
      gratuity_act_no: gratuity.gratuity_act_no.toString(),
      org_id: gratuity.org_id,
      gratuity_type: gratuity.gratuity_type,
      status: gratuity.status,
      coverage_date: gratuity.coverage_date,
      created_at: gratuity.created_at.toISOString(),
      updated_at: gratuity.updated_at.toISOString(),
    };
  }
}

module.exports = GratuityFactory;
