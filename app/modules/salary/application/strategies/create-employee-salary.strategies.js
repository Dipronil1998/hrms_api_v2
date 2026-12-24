// const { validateCreateOrganizationAdminSchema } = require('../../schemas/organization.schema');
const moment = require('moment');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');
class CreateEmployeeSalaryInformationUseCase {
  constructor(salaryRepository) {
    this.salaryRepository = salaryRepository;
  }

  async execute(month, year, userData) {

    // const validatedData = validateCreateOrganizationAdminSchema(organizationData);
    const employeeinformations = await this.salaryRepository.getAttendanceInfo(month, year, userData?.org_id)

    const labourWelfarState = employeeinformations?.[0]?.organizations?.state;
    const labourWelFareDetails = await this.salaryRepository.labourWelfareDetails(month, labourWelfarState);

    const ptaxState = employeeinformations?.[0]?.organizations?.org_ptaxs?.[0]?.state;
    const ptaxSession = employeeinformations?.[0]?.organizations?.org_ptaxs?.[0]?.financial_year;
    const ptaxDetails = await this.salaryRepository.ptaxDetails(ptaxState, ptaxSession);

    // console.log("ptaxDetails==", ptaxDetails);

    for (let i = 0; i < employeeinformations.length; i++) {
      const employeeData = employeeinformations[i];
      // Required thins 
      const epf_organization_status = employeeData?.organizations?.epf_organizations?.[0]?.epf_organization_status;
      const epf_organization_master = employeeData?.organizations?.epf_organizations?.[0]?.epf_organization_master;
      const epf_organization_is_enable = employeeData?.organizations?.epf_organizations?.[0]?.epf_organization_is_disabled;
      const epf_availability = employeeData?.employees?.employee_statutories?.[0]?.epf_availability;
      const wage_limit = employeeData?.employees?.employee_statutories?.[0]?.employee_contribution;

      const esi_organization_is_enable = employeeData?.organizations?.org_esi?.[0]?.is_esi;
      const esi_availability = employeeData?.employees?.employee_statutories?.[0]?.esi_availability;
      const employee_id = employeeData?.employee_id;
      const attendanceId = employeeData?.monthly_attendance_id;
      const salary_type = employeeData?.employees?.employee_benefits?.[0]?.salary_type;
      const wages_day = parseInt(employeeData?.employees?.employee_benefits?.[0]?.wages_day);

      const employee_first_name = employeeData?.employees?.first_name;
      const employee_last_name = employeeData?.employees?.last_name;
      const employee_code = employeeData?.employees?.employee_code;

      employeeData.employee_code = employee_code
      employeeData.employee_name = employee_first_name + " " + employee_last_name




      let real_gross_salary = parseFloat(employeeData?.employees?.employee_benefits?.[0]?.gross_salary);
      let basicSalary = parseFloat(employeeData?.employees?.employee_benefits?.[0]?.basic_salary);
      let month_days = parseInt(employeeData?.month_days || 30);
      let declared_holiday = parseInt(employeeData?.declared_holiday);
      let total_weekly_off = parseInt(employeeData?.total_weekly_off || 0);
      let scopeOfWorkDays = parseInt(employeeData?.scopeOfWorkDays);
      let ncp_days = parseInt(employeeData?.ncp_days);
      let total_payable_leave = parseInt(employeeData?.total_payable_leave);
      let payable_days = parseInt(employeeData?.payable_days);
      let present_days = parseInt(employeeData?.present_days);
      let ot_hours = parseInt(employeeData?.ot_hours || 0);
      let otRate = parseFloat(employeeData?.employees?.employee_benefits?.[0]?.ot_rate || 0);



      let labourWelfareFund = 0;
      let totalDays = month_days;

      if (salary_type == "wages") {
        totalDays = wages_day;
      }

      let ot_amount = parseFloat(((otRate * ot_hours) / 60).toFixed(2) || 0);
      let payable_basic_salary = (basicSalary / totalDays) * payable_days;
      let grossSalary = payable_basic_salary + ot_amount;
      let epf_wages = payable_basic_salary;
      let esi_wages = payable_basic_salary;
      let epf_amount = 0;
      let esi_amount = 0;
      let ee_epf_amount = 0;
      let ee_esi_amount = 0;
      let pTaxAmount = 0;
      let total_deduction = 0;



      if (employeeData?.organizations?.is_allow_lwf) {
        if (payable_days == 0) {
          labourWelfareFund = 0;
        } else {
          labourWelfareFund = parseInt(labourWelFareDetails?.employee_contribution) || 0;
        }
      } else {
        labourWelfareFund = 0;
      }
      console.log(labourWelfareFund, "===", employeeData?.organizations?.is_allow_lwf, month_days, payable_days);
      // console.log(parseFloat(payable_basic_salary.toFixed(2)) || 0, "====", payable_basic_salary, "zz");

      employeeData.CTC_salary = parseFloat(real_gross_salary.toFixed(2)) || 0;
      employeeData.basic_salary = parseFloat(basicSalary.toFixed(2)) || 0;
      employeeData.payable_basic_salary = parseFloat(payable_basic_salary.toFixed(2)) || 0;
      employeeData.ot_amount = parseFloat(ot_amount.toFixed(2)) || 0;
      employeeData.labour_welfare = parseFloat(labourWelfareFund.toFixed(2)) || 0;

      let allowances = [];

      for (let j = 0; j < employeeData?.employees?.employee_allowences.length; j++) {
        const allowanceData = employeeData?.employees?.employee_allowences[j];
        const allowance_name = allowanceData?.allowance_name;
        const allowance_type = allowanceData?.allowance_type;
        const allowance_value = allowanceData?.allowance_value;
        const no_work_no_pay = allowanceData?.no_work_no_pay;
        const is_esi_wages = allowanceData?.is_esi_wages;
        const is_epf_wages = allowanceData?.is_epf_wages;
        let allowanceAmount = 0;

        if (no_work_no_pay && allowance_type == "fixed") {
          allowanceAmount = (allowance_value / scopeOfWorkDays) * present_days;

          if (salary_type == "wages" && wages_day < present_days) {
            allowanceAmount = (allowance_value / scopeOfWorkDays) * wages_day;
          }

        }

        if (no_work_no_pay && allowance_type == "percentage") {
          allowanceAmount = ((basicSalary * allowance_value / 100) / scopeOfWorkDays) * present_days;


          if (salary_type == "wages" && wages_day < present_days) {
            allowanceAmount = ((basicSalary * allowance_value / 100) / scopeOfWorkDays) * wages_day;
          }

        }

        if (!no_work_no_pay && allowance_type == "fixed") {
          allowanceAmount = (allowance_value / totalDays) * payable_days;
        }

        if (!no_work_no_pay && allowance_type == "percentage") {
          allowanceAmount = ((basicSalary * allowance_value / 100) / totalDays) * payable_days;
        }

        if (is_esi_wages) {
          esi_wages = esi_wages + allowanceAmount;
        }

        if (is_epf_wages) {
          epf_wages = epf_wages + allowanceAmount;
        }

        grossSalary = grossSalary + allowanceAmount;
        allowances.push({ allowance_name: allowance_name, allowance_value: Number(allowanceAmount.toFixed(2)) });
      }

      employeeData.allowance = allowances;

      // EPF CALCULATION

      let epf_status = 0;
      let ee_epf_status = 0;

      if (epf_organization_status == "10%") {
        epf_status = 10 / 100;
        ee_epf_status = 10 / 100;
        if (epf_organization_master?.includes(2)) {
          ee_epf_status = 11 / 100;
        }
      }

      if (epf_organization_status == "12%") {
        epf_status = 12 / 100;
        ee_epf_status = 12 / 100;
        if (epf_organization_master?.includes(2)) {
          ee_epf_status = 13 / 100;
        }
      }
      // console.log(ee_epf_status,"ee_epf_status=");

      if (!epf_organization_is_enable ||
        !epf_availability ||
        !payable_days
      ) {
        epf_wages = 0
        epf_amount = 0
      } else {

        if (epf_wages > 15000 && wage_limit == "restrict_contribution") {
          epf_wages = 15000
        }

        epf_amount = epf_wages * epf_status;
        ee_epf_amount = epf_wages * ee_epf_status;
      }

      total_deduction = total_deduction + epf_amount
      employeeData.epf_wages = Math.round(epf_wages) || 0;
      employeeData.epf_amount = Math.round(epf_amount) || 0;
      employeeData.ee_epf_amount = Math.round(ee_epf_amount) || 0;

      // ESI CALCULATION
      if (!esi_organization_is_enable ||
        !esi_availability ||
        !payable_days
      ) {
        esi_wages = 0
        esi_amount = 0
      } else {
        const presentMonth = parseInt(month);
        const presentYear = parseInt(year);

        if (esi_wages <= 21000 || presentMonth === 3 || presentMonth === 9) {
          console.log("if=", presentMonth, esi_wages, ot_amount);
          console.log("if==", (esi_wages + ot_amount),Math.ceil((esi_wages + ot_amount)*(0.75 / 100)));

          if (esi_wages <= 21000) {
            esi_wages = esi_wages + ot_amount;
            esi_wages = Math.round(esi_wages)|| 0;
            esi_amount = Math.ceil((esi_wages) * (0.75 / 100))|| 0;
            ee_esi_amount = Math.ceil((esi_wages) * (3.25 / 100))|| 0;
            // console.log(esi_wages, "esi_wages=", esi_amount, "esi_amount=", Math.ceil((esi_wages + ot_amount) * (0.75 / 100)));
          }

        } else {
          const previousYear = presentYear - 1;
          esi_wages = esi_wages + ot_amount;

          let whereCound = {
            employee_id: employee_id
          }

          if (presentMonth >= 5 && presentMonth <= 9) {
            whereCound = {
              ...whereCound,
              month: { gte: 5, lte: 9 },
              year: presentYear
            }
          } else if (presentMonth === 11 || presentMonth === 12) {
            whereCound = {
              ...whereCound,
              month: { in: [9, 11, 12] },
              year: presentYear,
            };
          } else if (presentMonth >= 1 && presentMonth <= 3) {
            whereCound = {
              ...whereCound,
              OR: [
                {
                  month: { in: [1, 2, 3] },
                  year: presentYear,
                },
                {
                  month: { in: [10, 11, 12] },
                  year: previousYear,
                },
              ],
            };
          } else if (presentMonth >= 1 && presentMonth <= 3) {
            whereCound = {
              ...whereCound,
              OR: [
                {
                  month: { in: [1, 2, 3] },
                  year: presentYear,
                },
                {
                  month: { in: [10, 11, 12] },
                  year: previousYear,
                },
              ],
            };
          }

          const previousMonthEsiAmount = await this.salaryRepository.priviousDeductionEsi(whereCound);

          esi_wages = previousMonthEsiAmount && previousMonthEsiAmount > 0 ? Math.round(esi_wages) : 0;
          esi_amount = previousMonthEsiAmount && previousMonthEsiAmount > 0 ? Math.ceil(esi_wages * (0.75 / 100)) : 0;
          ee_esi_amount = previousMonthEsiAmount && previousMonthEsiAmount > 0 ? Math.ceil(esi_wages * (3.25 / 100)) : 0;
          // console.log(previousMonthEsiAmount, "previousMonthEsiAmount==",esi_wages,"esi_wages=",esi_amount,"esi_amount=", Math.ceil(esi_wages * (0.75 / 100)));
        }

      }

      total_deduction = total_deduction + esi_amount
      employeeData.esi_wages = esi_wages;
      employeeData.esi_amount = esi_amount;
      employeeData.ee_esi_amount = ee_esi_amount;


      if (payable_days > 0 && ptaxDetails?.tax_cal) {
        for (let m = 0; m < ptaxDetails?.tax_cal.length; m++) {
          let tax = ptaxDetails?.tax_cal[m];
          let minValue = parseInt(tax?.min_salary) || 0;
          let maxValue = tax?.max_salary ? parseInt(tax?.max_salary) : "Above";
          if (maxValue == 'Above' && grossSalary >= minValue) {
            pTaxAmount = parseInt(tax?.tax_amount);
          }
          else if (grossSalary >= minValue && grossSalary <= maxValue) {
            pTaxAmount = parseInt(tax?.tax_amount);
          }
        }
      }
      total_deduction = total_deduction + labourWelfareFund + pTaxAmount || 0;
      // console.log(total_deduction, labourWelfareFund, pTaxAmount, "====");

      employeeData.gross_salary = parseFloat(grossSalary.toFixed(2)) || 0
      employeeData.pTaxAmount = Math.round(pTaxAmount) || 0;
      employeeData.ee_epf_amount = Math.round(ee_epf_amount) || 0;
      employeeData.ee_esi_amount = Math.round(ee_esi_amount) || 0;
      employeeData.total_deduction = parseFloat(total_deduction.toFixed(2)) || 0;
      employeeData.payable_salary = Math.round(grossSalary - total_deduction) || 0;
      employeeData.monthly_attendance_id = Math.round(attendanceId);
      employeeData.ot_hour = ot_hours;
      employeeData.ot_rate = otRate;
      employeeData.tds = 0;
      employeeData.loan_advance = 0;
      employeeData.bonus_amount = 0;
      employeeData.incentive_amount = 0;
      employeeData.advance_amount = 0;
      employeeData.canteen = 0;
      employeeData.epf_arrear = 0;
      employeeData.esic_arrear = 0;
      employeeData.gross_arrear = 0;
      employeeData.any_other_amt = 0;
      employeeData.any_other_deduction = 0;

      delete employeeData.employees;
      delete employeeData.organizations;
      delete employeeData.declared_holiday;
      delete employeeData.total_weekly_off;
      delete employeeData.scopeOfWorkDays;
      delete employeeData.total_payable_leave;
      delete employeeData.present_days;
      delete employeeData.ot_hours;
      delete employeeData.is_approve;

      // console.log(labourWelfareFund, pTaxAmount, total_deduction, "dd==");


    }

    // console.log(employeeinformations, "employeeinformations=");
    // return
    const generateSalary = await this.salaryRepository.generateSalary(month, year, userData?.org_id, employeeinformations)
    // console.log(generateSalary, "generateSalary=");

    if (generateSalary?.count <= 0) {
      const error = new Error(`attendance not approved for this month`);
      error.statusCode = CONFLICT;
      throw error;
    }
    return generateSalary;
  }


}

module.exports = CreateEmployeeSalaryInformationUseCase;
