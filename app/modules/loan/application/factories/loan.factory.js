const Loan = require('../../entities/loan.entity');

class LoanFactory {
    static fromObject(obj) {
        return new Loan(obj);
    }

    static toObject(loan) {
        return {
            loan_id: loan.loan_id,
            orgId: loan.org_id,
            employee_id: loan.employee_id,
            loan_amount: loan.loan_amount,
            deduction_type: loan.deduction_type,
            tenure: loan.tenure,
            monthly_deduction: loan.monthly_deduction,
            loan_issue_date: loan.loan_issue_date,
            loan_deduction_date: loan.loan_deduction_date
        };
    }

    //   static toArrayObject(holidays) {
    //     const { data, pagination } = holidays;

    //     const holidayArray = data.map((holiday) => ({
    //       holidayId: holiday.holiday_id,
    //       orgId: holiday.org_id,
    //       holidayDate: holiday.holiday_date,
    //       holidayName: holiday.holiday_name,
    //       holidayType: holiday.holiday_type,
    //       // created_at: holiday.created_at.toISOString(),
    //       // updated_at: holiday.updated_at.toISOString(),
    //     }));

    //     return {
    //       holidays: holidayArray,
    //       total: pagination,
    //     };
    //   }
}

module.exports = LoanFactory;
