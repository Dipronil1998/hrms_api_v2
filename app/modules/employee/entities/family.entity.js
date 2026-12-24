class Family {
    constructor({
        name,
        relationship,
        date_of_birth,
        is_depend_on_family,
        contact_no,
        address,
        // employee_family_file
    }) {
        this.name = name;
        this.relationship = relationship;
        this.date_of_birth = date_of_birth;
        this.is_depend_on_family = is_depend_on_family;
        this.contact_no = contact_no;
        this.address = address; 
        // this.employee_family_file = employee_family_file; 
    }
}

module.exports = Family;
