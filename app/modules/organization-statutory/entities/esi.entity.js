class Esi {
  constructor({
    isEsi,
    esiCode,
    coverageDate,
    employeeContribution,
    employerContribution,
    esiOffice,
    address,
    city,
    state,
    country,
    pincode,
    location,
    isIncludingEmployeeCtc,
  }) {
    this.is_esi = Boolean(isEsi);
    this.esi_code = esiCode?.toString() || null;
    this.coverage_date = coverageDate ? new Date(coverageDate).toISOString() : null;
    this.employee_contribution = parseFloat(employeeContribution) || 0;
    this.employer_contribution = parseFloat(employerContribution) || 0;
    this.esi_office = esiOffice?.toString() || null;
    this.address = address?.toString() || null;
    this.city = city?.toString() || null;
    this.state = state || null;
    this.country = country?.toString() || null;
    this.pincode = pincode?.toString() || null;
    this.location = location?.toString() || null;
    this.is_including_employee_ctc = Boolean(isIncludingEmployeeCtc);
  }
}

module.exports = Esi;
