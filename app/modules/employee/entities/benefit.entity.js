class Benefit {
    constructor({
        salary_type,
        salary_known,
        basic_salary,
        gross_salary,
        ctc_salary,
        basic_percentage,
        wages_type,
        wages_rate,
        wages_payment_mode,
        wages_day,
        payment_mode,
        ot_rate,
        labour_welfare_fund,
        employee_allowance,
        employee_weekly_holiday
    }) {
        this.salaryType = salary_type;
        this.salaryKnown = salary_known;
        this.basicSalary = basic_salary;
        this.grossSalary = gross_salary;
        this.ctcSalary = ctc_salary;
        this.basicPercentage = basic_percentage;
        this.wagesType = wages_type ? wages_type : null;
        this.wagesRate = wages_rate ? wages_rate : null;
        this.wagesPaymentMode = wages_payment_mode ? wages_payment_mode : null;
        this.wagesDay = wages_day ? wages_day : null;
        this.paymentMode = payment_mode;
        this.otRate = ot_rate ? ot_rate : null;
        this.labourWelfareFund = labour_welfare_fund;
        this.employeeAllowance = employee_allowance;
        this.employeeWeeklyHoliday = employee_weekly_holiday;
    }
}

module.exports = Benefit;
