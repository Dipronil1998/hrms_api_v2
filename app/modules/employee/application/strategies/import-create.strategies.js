const User = require("../../../auth/entities/auth.entity");
const Employee = require("../../entities/employee.entity");
const Statutory = require("../../entities/statutory.entities");


class ImportCreateStrategies {
    constructor(employeeRepository, authRepository) {
        this.employeeRepository = employeeRepository;
        this.authRepository = authRepository;
    }

    async execute(employeeData, orgId) {
        try {
            let empPayload;
            let employee_code;
            for (let index = 0; index < employeeData?.data.length; index++) {
                const elementData = employeeData?.data[index];

                const orgsPrefixAndCode = await this.employeeRepository.getOrganisationPrefixAndCode(orgId);

                if (!elementData?.employee_code) {
                    employee_code = orgsPrefixAndCode?.last_code_inserted ? Number(orgsPrefixAndCode?.last_code_inserted) + 1 : 0
                } else {
                    employee_code = elementData?.employee_code > orgsPrefixAndCode?.last_code_inserted ? elementData?.employee_code : orgsPrefixAndCode?.last_code_inserted;
                }

                const auth = new User({
                    username: `${elementData.email || orgsPrefixAndCode?.prefix}${Math.floor(Math.random() * 100000)}`,
                    password: '12345678',
                    email: elementData.email || `${orgsPrefixAndCode?.prefix}${elementData?.employee_code ? elementData?.employee_code : employee_code}${Math.floor(Math.random() * 100000)}@yopmail.com`,
                    userType: 'employee',
                    is_active: true
                });

                await auth.hashPassword();
                const createUser = await this.authRepository.createUserEmployee(auth);



                let employment_type;
                if (elementData?.employment_type == "permanent") {
                    employment_type = "part_time"
                }
                else if (elementData?.employment_type == "Proversion period") {
                    employment_type = "proversion_period"
                }
                else if (elementData?.employment_type == "Contractual") {
                    employment_type = "Contractual"
                }
                else {
                    employment_type = "full_time"
                }

                // if (elementData?.esi_availability == "Yes" || elementData?.esi_availability == "yes") {
                //     elementData.esi_availability = true;
                // }else{
                //     elementData.esi_availability = false;
                // }
                let gender;
                if (elementData.gender == "Male" || elementData.gender == "male") {
                    gender = "male"
                } else if (elementData.gender == "Female" || elementData.gender == "female") {
                    gender = "female"
                } else {
                    gender = "others"
                }

                const formattedEmployeeCode = String(elementData?.employee_code ? elementData?.employee_code : employee_code).padStart(2, '0');
                empPayload = {
                    user_id: createUser?.user_id,
                    org_id: orgId,
                    employee_code: `${orgsPrefixAndCode?.prefix}${formattedEmployeeCode}`,
                    full_name: `${elementData?.first_name} ${elementData?.last_name}`,
                    first_name: elementData?.first_name,
                    last_name: elementData?.last_name,
                    phone: elementData?.phone,
                    email: elementData?.email,
                    employment_type: employment_type,
                    branch_id: elementData?.branch_id,
                    department_id: elementData?.department_id,
                    designation_id: elementData?.designation_id,
                    date_of_birth: new Date(elementData?.date_of_birth),
                    gender: gender,
                    marital_status: elementData?.marital_status,
                    join_date: new Date(elementData?.join_date),
                    status: "active",
                    permanent_address: elementData?.permanent_address,
                    permanent_city: elementData?.permanent_city,
                    permanent_state: elementData?.state_id,
                    permanent_country: elementData?.permanent_country,
                    permanent_pincode: elementData?.permanent_pincode,
                    permanent_location: "",
                    permanent_landmark: "",
                    present_address: "",
                    present_landmark: "",
                    employment_status: "permanent",
                }

                let employee = new Employee(empPayload);
                let statutory = new Statutory(elementData);

                console.log(statutory, employee, "statutory=");


                const savedEmployee = await this.employeeRepository.create(employee);



                statutory = {
                    ...statutory,
                    epf_availability: statutory.epf_availability == "yes" ? true : false,
                    esi_availability: statutory.esi_availability == "yes" ? true : false,
                    retired_govt_employee: statutory.retired_govt_employee == "yes" ? true : false,
                    member_payroll: false,
                    emp_id: Number(savedEmployee?.employee_id)
                }
                const savedStatutory = await this.employeeRepository.createStatutory(statutory);
                const updateCode = await this.employeeRepository.updateOrganisationCode(Number(employee_code ?? 0), orgId);
            }


            return true;
        } catch (error) {
            throw error;


        }

    }

}

module.exports = ImportCreateStrategies;
