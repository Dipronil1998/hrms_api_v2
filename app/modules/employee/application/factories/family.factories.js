const { fa } = require('@faker-js/faker');
const Family = require('../../entities/family.entity');

class FamilyFactory {
    static fromObject(obj) {
        return new Family(obj);
    }

    static toObjectData(family) {
        return family[0];
    }

    static toObject(family) {
        return {
            name: family.name,
            relationship: family.relationship,
            date_of_birth: family.date_of_birth,
            is_depend_on_family: family.is_depend_on_family,
            contact_no: family.contact_no,
            address: family.address,
            employee_family_file: family.employee_family_file,
        };
    }

    static toArrayObject(familyData) {
        // const { data, pagination } = familyData;

        const familyArray = familyData.map((family) => ({
            family_id:family.family_id,
            name: family.name,
            relationship: family.relationship,
            date_of_birth: family.date_of_birth,
            is_depend_on_family: family.is_depend_on_family,
            contact_no: family.contact_no,
            address: family.address,
            employee_family_file: family.employee_family_file,
        }));

        return {
            families: familyArray,
            // total: pagination,
        };
    }
}

module.exports = FamilyFactory;
