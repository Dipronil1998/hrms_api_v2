class Pay {
    constructor({
        salary_type,
        payment_mode,
        ammount,
        payment_by,
        wages_type,
        wages_rate,
        wages_payment_mode,
        wages_days,
        bank_name,
        branch_name,
        account_number,
        ifsc_code,
        // kyc_additional_info,
    }) {
        this.salary_type = salary_type;
        this.payment_mode = payment_mode;
        this.ammount = ammount;
        this.payment_by = payment_by;
        this.wages_type = wages_type;
        this.wages_rate = wages_rate;
        this.wages_payment_mode = wages_payment_mode;
        this.wages_day = wages_days;
        this.bank_name = bank_name;
        this.branch_name = branch_name;
        this.account_number = account_number;
        this.ifsc_code = ifsc_code;
        // this.kyc_additional_info = kyc_additional_info;
    }
}

module.exports = Pay;
