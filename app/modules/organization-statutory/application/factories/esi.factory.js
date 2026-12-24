const Esi = require('../../entities/esi.entity');

class EsiFactory {
  static fromObject(obj) {
    return new Esi(obj);
  }

  static toObject(esi) {
    return {
      is_esi: esi.is_esi,
      esi_code: esi.esi_code,
      coverage_date: esi.coverage_date ? new Date(esi.coverage_date).toISOString() : null,
      employee_contribution: parseFloat(esi.employee_contribution),
      employer_contribution: parseFloat(esi.employer_contribution),
      esi_office: esi.esi_office,
      address: esi.address,
      city: esi.city,
      state: esi.state,
      country: esi.country,
      pincode: esi.pincode,
      location: esi.location,
      is_including_employee_ctc: esi.is_including_employee_ctc,
    };
  }
}

module.exports = EsiFactory;
