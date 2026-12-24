class Statutory {
    constructor({
        esi_availability,
        esic_insurance_number,
        esic_registration_date,
        esic_card_attachment,
        epf_availability,
        member_payroll,
        epf_id_ac_no,
        uan_no,
        ppo_no,
        employee_contribution,
        retired_govt_employee,
        epf_registration_date,
        epf_uan_attachment,
        bank_name,
        branch_name,
        account_number,
        ifsc_code,
        kyc_additional_info
    }) {
        this.esi_availability = esi_availability || false
        this.esic_insurance_number = esic_insurance_number || null
        this.esic_registration_date = esic_registration_date || null
        this.esic_card_attachment = esic_card_attachment || null
        this.epf_availability = epf_availability  || false
        this.member_payroll = member_payroll == "null" ? null : member_payroll
        this.epf_id_ac_no = epf_id_ac_no || null
        this.uan_no = uan_no || null
        this.ppo_no = ppo_no || null
        this.employee_contribution = employee_contribution || null
        this.retired_govt_employee = retired_govt_employee == "null" ? false : retired_govt_employee
        this.epf_registration_date = epf_registration_date || null
        this.epf_uan_attachment = epf_uan_attachment || null
        this.bank_name = bank_name || null
        this.branch_name = branch_name || null
        this.account_number = account_number || null
        this.ifsc_code = ifsc_code || null
        this.kyc_additional_info = kyc_additional_info
    }
}

module.exports = Statutory;
