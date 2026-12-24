class Loan {
    constructor({ 
        // org_id,
        employee_id,
        loan_amount,
        deduction_type,
        tenure,
        monthly_deduction,
        loan_issue_date,
        loan_deduction_date }) {
        // this.org_id = org_id;
        this.employee_id = employee_id;
        this.loan_amount = loan_amount;
        this.deduction_type = deduction_type;
        this.tenure = tenure;
        this.monthly_deduction = monthly_deduction;
        this.loan_issue_date = loan_issue_date;
        this.loan_deduction_date = loan_deduction_date;

    }
}

module.exports = Loan;
