const Allowance = require('../../entities/allowance.entity');

class AdminFactory {
  static fromObject(obj) {
    return new Allowance(obj);
  }

  static toObject(allowance) {
    return {
      allowanceId: allowance.allowance_id,
      org_id: allowance.org_id,
      allowanceName: allowance.allowance_name.toString(),
      slug: allowance.slug.toString(),
      allowanceType: allowance.allowance_type,
      allowanceValue: allowance.allowance_value,
      noWorkNoPay: allowance.no_work_no_pay,
      isEsiWages: allowance.is_esi_wages,
      isEpfWages: allowance.is_epf_wages,
      status: allowance.status,
      created_at: allowance.created_at.toISOString(),
      updated_at: allowance.updated_at.toISOString(),
    };
  }

  static toArrayObject(allowanceData) {
    const { data, pagination } = allowanceData;

    const allowanceArray = data.map((allowance) => ({
      allowanceId: allowance.allowance_id,
      org_id: allowance.org_id,
      allowanceName: allowance.allowance_name.toString(),
      slug: allowance.slug.toString(),
      allowanceType: allowance.allowance_type,
      allowanceValue: allowance.allowance_value,
      noWorkNoPay: allowance.no_work_no_pay,
      isEsiWages: allowance.is_esi_wages,
      isEpfWages: allowance.is_epf_wages,
      status: allowance.status,
      created_at: allowance.created_at.toISOString(),
      updated_at: allowance.updated_at.toISOString(),
    }));

    return {
      allowances: allowanceArray,
      total: pagination,
    };
  }
}

module.exports = AdminFactory;
