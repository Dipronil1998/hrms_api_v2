

class ExitFormalityFactory {

    static toObject(exitFormality) {
        return {
            exit_formality_id:exitFormality.exit_formality_id,
            exit_date: exitFormality.exit_date,
            settlement_date: exitFormality.settlement_date,
            reason_for_exit: exitFormality.reason_for_exit
        };
    }

}

module.exports = ExitFormalityFactory