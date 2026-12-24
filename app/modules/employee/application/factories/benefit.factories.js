

class BenefitFactory {

    static toObject(benefit) {
        return {
            salaryType: benefit.salary_type,
            salaryKnown: benefit.salary_known,
            basicSalary: benefit.basic_salary,
            grossSalary: benefit.gross_salary,
            ctcSalary: benefit.ctc_salary,
            basicPercentage: benefit.basic_percentage,
            wagesType: benefit.wages_type,
            wagesRate: benefit.wages_rate,
            wagesPaymentMode: benefit.wages_payment_mode,
            wagesDay: benefit.wages_day,
            paymentMode: benefit.payment_mode,
            otRate: benefit.ot_rate,
            labourWelfareFund: benefit.labour_welfare_fund,
        };
    }
    static getInObject(benefit) {
        console.log(benefit, "benefit==");

        return {
            employee_benefit_id: benefit.employee_benefit_id,
            salaryType: benefit.salary_type,
            salaryKnown: benefit.salary_known,
            basicSalary: benefit.basic_salary,
            grossSalary: benefit.gross_salary,
            ctcSalary: benefit.ctc_salary,
            basicPercentage: benefit.basic_percentage,
            wagesType: benefit.wages_type,
            wagesRate: benefit.wages_rate,
            wagesPaymentMode: benefit.wages_payment_mode,
            wagesDay: benefit.wages_day,
            paymentMode: benefit.payment_mode,
            otRate: benefit.ot_rate,
            labourWelfareFund: benefit.labour_welfare_fund,
            employee_allowences: benefit.employees.employee_allowences?.map(it => ({
                employee_allowence_id: it?.employee_allowence_id,
                allowanceId: it?.allowance_id,
                allowanceName: it?.allowance_name,
                allowanceType: it?.allowance_type,
                allowanceValue: it?.allowance_value,
                noWorkNoPay: it?.no_work_no_pay,
                isEsiWages: it?.is_esi_wages,
                isEpfWages: it?.is_epf_wages

            })),
        };
    }
    static getAllowancesArrayObject(benefitAllowance, employeeStatutories) {
        console.log(benefitAllowance, "benefitAllowance==", employeeStatutories);

        return benefitAllowance?.map(it => ({
            allowanceId: it?.allowance_id,
            allowanceName: it?.allowance_name,
            allowanceType: it?.allowance_type,
            allowanceValue: it?.allowance_value,
            noWorkNoPay: it?.no_work_no_pay,
            isEsiWages:
                it?.is_esi_wages ?
                    employeeStatutories?.esi_availability ?? false
                    : false,
            isEpfWages:
                it?.is_epf_wages ?
                    employeeStatutories?.epf_availability ?? false
                    : false,
            status: it?.status,
            is_default: it?.is_default
        }));
    }

}

module.exports = BenefitFactory