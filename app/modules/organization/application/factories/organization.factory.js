class OrganizationFactory {
  static toObject(org, act) {

    if (org.payment_type) {
      let text = org.payment_type;
      org.payment_type = text.split(",");
    }

    if (act) {
      org.act = act;
    }
    return org;
  }

  static toObjectOrgBranch(org) {
    return org;
  }

  static toObjectUpdateOrgBranch(org) {
    return org[0];
  }

  static toObjectOrgPtax(ptax) {
    return ptax;
  }

  static toObjectOrgBank(bank) {
    return bank;
  }
  static toObjectOrgOwner(owner) {
    return owner;
  }
  
  static toObjectLeavePolicy(data) {
    return data
  }
  static toObjectWeeklyHoliday(data) {
    return data
  }
}

module.exports = OrganizationFactory;
