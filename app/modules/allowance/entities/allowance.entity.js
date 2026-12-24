class Allowance {
  constructor({
    allowanceName,
    slug,
    orgId,
    allowanceType = true,
    allowanceValue = 0,
    noWorkNoPay = true,
    isEsiWages = true,
    isEpfWages = true,
    status = true,
  }) {
    this.allowance_name = allowanceName.toString();
    this.slug = slug.toString();
    this.org_id = orgId || null;
    this.allowance_type = allowanceType;
    this.allowance_value = allowanceValue;
    this.no_work_no_pay = noWorkNoPay;
    this.is_esi_wages = isEsiWages;
    this.is_epf_wages = isEpfWages;
    this.status = status;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Allowance;
