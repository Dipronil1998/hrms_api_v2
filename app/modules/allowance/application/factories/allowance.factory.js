const Allowance = require('../../entities/allowance.entity');

class AllowanceFactory {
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
      is_default: allowance.is_default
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
      is_default: allowance.is_default
    }));

    return {
      allowances: allowanceArray,
      total: pagination,
    };
  }
}

module.exports = AllowanceFactory;
