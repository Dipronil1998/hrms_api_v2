const Statutory = require('../../entities/statutory.entities');

class StatutoryFactory {
    static fromObject(obj) {
        return new Family(obj);
    }

    static toObject(statutory) {
        return {
            esi_availability: statutory.esi_availability,
            esic_insurance_number: statutory.esic_insurance_number,
            esic_registration_date: statutory.esic_registration_date,
            esic_card_attachment: statutory.esic_card_attachment,
            epf_availability: statutory.epf_availability,
            member_payroll: statutory.member_payroll,
            epf_id_ac_no: statutory.epf_id_ac_no,
            uan_no: statutory.uan_no,
            ppo_no: statutory.ppo_no,
            employee_contribution: statutory.employee_contribution,
            retired_govt_employee: statutory.retired_govt_employee,
            epf_registration_date: statutory.epf_registration_date,
            epf_uan_attachment: statutory.epf_uan_attachment,
            bank_name: statutory.bank_name,
            branch_name: statutory.branch_name,
            account_number: statutory.account_number,
            ifsc_code: statutory.ifsc_code,
            kyc_additional_info: statutory.kyc_additional_info
        };
    }

    static toArrayObject(statutoryData) {
        // const { data, pagination } = statutoryData;

        const statutoryArray = statutoryData.map((statutory) => ({
            esi_availability: statutory.esi_availability,
            esic_insurance_number: statutory.esic_insurance_number,
            esic_registration_date: statutory.esic_registration_date,
            esic_card_attachment: statutory.esic_card_attachment,
            epf_availability: statutory.epf_availability,
            member_payroll: statutory.member_payroll,
            epf_id_ac_no: statutory.epf_id_ac_no,
            uan_no: statutory.uan_no,
            ppo_no: statutory.ppo_no,
            employee_contribution: statutory.employee_contribution,
            retired_govt_employee: statutory.retired_govt_employee,
            epf_registration_date: statutory.epf_registration_date,
            epf_uan_attachment: statutory.epf_uan_attachment,
            bank_name: statutory.bank_name,
            branch_name: statutory.branch_name,
            account_number: statutory.account_number,
            ifsc_code: statutory.ifsc_code,
            kyc_additional_info: statutory.kyc_additional_info
        }));

        return {
            statutory: statutoryArray,
            // total: pagination,
        };
    }
}

module.exports = StatutoryFactory;
