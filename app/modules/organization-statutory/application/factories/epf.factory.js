const Epf = require('../../entities/esi.entity');

class EpfFactory {
  static fromObject(obj) {
    return new Epf(obj);
  }

  static toObject(epf) {
    return {
      orgId: epf.org_id,
      epfOrganizationNumber: epf.epf_organization_number,
      epfOrganizationStatus: epf.epf_organization_status,
      epfOrganizationCoverageDate: epf.epf_organization_coverage_date,
      epfOrganizationEmployeeContribution: epf.epf_organization_employee_contribution,
      epfOrganizationEmployerContribution: epf.epf_organization_employer_contribution,
      epfOrganizationOffice: epf.epf_organization_office,
      epfOrganizationAddress: epf.epf_organization_address,
      epfOrganizationCity: epf.epf_organization_city,
      epfOrganizationState: epf.epf_organization_state,
      epfOrganizationCountry: epf.epf_organization_country,
      epfOrganizationPinCode: epf.epf_organization_pin_code,
      epfOrganizationLocation: epf.epf_organization_location,
      epfOrganizationMaster: epf.epf_organization_master,
      epfOrganizationIsDisabled: epf.epf_organization_is_disabled,
    };
  }
}

module.exports = EpfFactory;
