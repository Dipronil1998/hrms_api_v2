class Salary {
    constructor({
        ot_hour,
        tds,
        bonus_amount,
        incentive_amount,
        advance_amount,
        canteen,
        epf_arrear,
        esic_arrear,
        gross_arrear,
        any_other_amt,
        any_other_deduction,
        no_work_for_full_month,
        remarks
    }) {
        // this.ot_hour = ot_hour || 0;
        this.tds = tds || 0;
        this.bonus_amount = bonus_amount || 0;
        this.incentive_amount = incentive_amount || 0;
        this.advance_amount = advance_amount || 0;
        this.canteen = canteen || 0;
       /* this.epf_arrear = epf_arrear || 0;
        this.esic_arrear = esic_arrear || 0;
        this.gross_arrear = gross_arrear || 0;*/
        this.any_other_amt = any_other_amt || 0;
        this.any_other_deduction = any_other_deduction || 0;
        this.no_work_for_full_month = no_work_for_full_month || false;
        this.remarks = remarks || null;

    }
}

module.exports = Salary;
