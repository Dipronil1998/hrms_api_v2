const Nominee = require('../../entities/nominee.entity');

class NomineeFactory {
    static fromObject(obj) {
        return new Nominee(obj);
    }

    static toObjectData(nominee) {
        return nominee[0];
    }

    static toObject(nominee) {
        return {
            nominee_id: nominee.nominee_id,
            name: nominee.name,
            relationship: nominee.relationship,
            date_of_birth: nominee.date_of_birth,
            contact_no: nominee.contact_no,
            percentage_of_benefit: nominee.percentage_of_benefit,
            address: nominee.address,
            employee_nominee_file: nominee.employee_nominee_file,
            bank_name: nominee.bank_name,
            account_number: nominee.account_number,
            ifcs: nominee.ifcs,
        };
    }

    static toArrayObject(nomineeData) {
        // const { data, pagination } = nomineeData;
        console.log(nomineeData);
        
        const nomineeArray = nomineeData.map((nominee) => ({
            nominee_id:nominee.nominee_id,
            name: nominee.name,
            relationship: nominee.relationship,
            date_of_birth: nominee.date_of_birth,
            contact_no: nominee.contact_no,
            percentage_of_benefit: nominee.percentage_of_benefit,
            address: nominee.address,
            employee_nominee_file: nominee.employee_nominee_file,
            bank_name: nominee.bank_name,
            account_number: nominee.account_number,
            ifcs: nominee.ifcs,
        }));

        return {
            nominees: nomineeArray,
            // total: pagination,
        };
    }
}

module.exports = NomineeFactory;
