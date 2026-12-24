class Nominee {
    constructor({
        name,
        relationship,
        date_of_birth,
        contact_no,
        percentage_of_benefit,
        address,
        attachment,
        bank_name,
        account_number,
        ifcs
    }) {
        this.name = name;
        this.relationship = relationship;
        this.date_of_birth = date_of_birth;
        this.contact_no = contact_no;
        this.percentage_of_benefit = percentage_of_benefit;
        this.address = address;
        this.attachment = attachment;
        this.bank_name = bank_name;
        this.account_number = account_number;
        this.ifcs = ifcs;
    }
}

module.exports = Nominee;
