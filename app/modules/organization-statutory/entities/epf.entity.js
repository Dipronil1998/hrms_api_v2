class Epf {
  constructor({
    orgId,
    epfOrganizationNumber,
    epfOrganizationStatus,
    epfOrganizationCoverageDate,
    epfOrganizationEmployeeContribution,
    epfOrganizationEmployerContribution,
    epfOrganizationOffice,
    epfOrganizationAddress,
    epfOrganizationCity,
    epfOrganizationState,
    epfOrganizationCountry,
    epfOrganizationPinCode,
    epfOrganizationLocation,
    epfOrganizationMaster,
    epfOrganizationIsDisabled,
  }) {
    this.org_id = orgId;
    this.epf_organization_number = epfOrganizationNumber;
    this.epf_organization_status = epfOrganizationStatus;
    this.epf_organization_coverage_date = epfOrganizationCoverageDate || null;
    this.epf_organization_employee_contribution = epfOrganizationEmployeeContribution;
    this.epf_organization_employer_contribution = epfOrganizationEmployerContribution;
    this.epf_organization_office = epfOrganizationOffice;
    this.epf_organization_address = epfOrganizationAddress;
    this.epf_organization_city = epfOrganizationCity;
    this.epf_organization_state = epfOrganizationState || null;
    this.epf_organization_country = epfOrganizationCountry;
    this.epf_organization_pin_code = epfOrganizationPinCode;
    this.epf_organization_location = epfOrganizationLocation;
    this.epf_organization_master = JSON.stringify(epfOrganizationMaster);
    this.epf_organization_is_disabled = epfOrganizationIsDisabled;
  }
}

module.exports = Epf;

// epf_organization_number
// epf_organization_status
// epf_organization_coverage_date
// epf_organization_employee_contribution
// epf_organization_employer_contribution
// epf_organization_office
// epf_organization_address
// epf_organization_city
// epf_organization_state
// epf_organization_country
// epf_organization_pin_code
// epf_organization_location
// epf_organization_master
// epf_organization_is_disabled
