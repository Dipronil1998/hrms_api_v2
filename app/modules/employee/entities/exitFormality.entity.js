class ExitFormality {
    constructor({
        exit_date,
        settlement_date,
        reason_for_exit
    }) {
        this.exit_date = exit_date;
        this.settlement_date = settlement_date;
        this.reason_for_exit = reason_for_exit;
    }
}

module.exports = ExitFormality;
