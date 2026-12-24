const Ownership = require('../../entities/ownership.entity'); // Adjust the path as necessary

class OwnershipFactory {
  static fromObject(obj) {
    return new Ownership(obj);
  }
  static toArrayObjectById(ownershipData) {
    return ownershipData;
  }

  static toOrganizationBenefitObject(benefitData) {
    return {
      org_id: benefitData.org_id,
      bonus_status: benefitData.bonus_status,
      ex_gratia: benefitData.ex_gratia,
      incentive_application: benefitData.incentive_application,
      ot_application: benefitData.ot_application,
      labour_welfare_fund: benefitData.labour_welfare_fund,
      breakTime: benefitData.breakTime,
      employmentType: benefitData.employmentType,
      isNoticePeriod: benefitData.isNoticePeriod,
      isProvisionPeriod: benefitData.isProvisionPeriod,
      loginTime: benefitData.loginTime,
      logoutTime: benefitData.logoutTime,
      provisionDays: benefitData.provisionDays,
      shiftManagement: benefitData.shiftManagement,
      workMode: benefitData.workMode,
      noticeDays: benefitData.noticeDays,
      leave_type: benefitData?.leave_type,
      prefix: benefitData?.prefix,
      leave_staging: benefitData?.leave_staging

    };
  }

  static toArrayObject(ownershipData) {
    const { data, pagination } = ownershipData;
    const ownershipArray = data.map((ownership) => ({
      id: ownership.owner_id,
      name: ownership.name.toString(),
      phone: ownership.phone,
      email: ownership.email.toString(),
      designation: ownership.designation.toString(),
      identity_no: ownership.identity_no.toString(),
      pan: ownership.pan.toString(),
    }));

    return {
      ownerships: ownershipArray,
      pagination,
    };
  }
}

module.exports = OwnershipFactory;
