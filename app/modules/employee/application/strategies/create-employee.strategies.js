const e = require('cors');
const User = require('../../../auth/entities/auth.entity');
const Employee = require('../../entities/employee.entity');
const { validateCreateEmployee } = require('../../schemas/employee.schema');
const EmployeeFactory = require('../factories/employee.factories');

class CreateEmployeeStrategies {
  constructor(employeeRepository, authRepository) {
    this.employeeRepository = employeeRepository;
    this.authRepository = authRepository;
  }

  async execute(employeeData, userData, file) {

    const validatedData = validateCreateEmployee(employeeData);

    // console.log(employeeData, "validatedData=");

    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
    } else {
      validatedData.path = '';
    }

    let employee = new Employee(validatedData);
    let employee_code;
    const orgsPrefixAndCode = await this.employeeRepository.getOrganisationPrefixAndCode(userData.org_id);
    console.log(orgsPrefixAndCode, "orgsPrefixAndCode");

    if (!orgsPrefixAndCode?.last_code_inserted) {
      employee_code = 1; 
    } else {
      employee_code = parseInt(orgsPrefixAndCode.last_code_inserted, 10) + 1;
    }

    const formattedEmployeeCode = String(employee_code).padStart(2, '0');

    employee = {
      ...employee,
      org_id: userData.org_id,
      employee_code: `${orgsPrefixAndCode?.prefix}${formattedEmployeeCode}`,
      employee_image: validatedData.path
    };

    // console.log(employee, "employee=");

    // return

    const getEmail = await this.employeeRepository.getEmployeeInfoByEmail(userData.org_id, employee?.email || `${employee.employee_code}@yopmail.com`);

    if (getEmail) {
      throw new Error("An employee with this email address already exists. Please use a different email.");
    }

    const getPhone = await this.employeeRepository.getEmployeeInfoByPhone(userData.org_id, employee.phone);

    if (getPhone) {
      throw new Error("An employee with this phone address already exists. Please use a different phone.");
    }

    // const savedEmployee = await prisma.$transaction(async (prisma) => {
    // if(savedEmployee){
    const auth = new User({
      username: `${employee.employee_code}`,
      password: '12345678',
      email: employee?.email || `${employee.employee_code}@yopmail.com`,
      userType: 'employee',
      is_active: true
    });
    await auth.hashPassword();

    const user = await this.authRepository.findByEmail(employee.email || `${employee.employee_code}@yopmail.com`);
    if (user) {
      throw new Error("Your mail is already in User")
    }


    const createUser = await this.authRepository.createUserEmployee(auth);
    employee = {
      ...employee,
      user_id: createUser.user_id,
    }
    const savedEmployee = await this.employeeRepository.create(employee);
    const updateCode = await this.employeeRepository.updateOrganisationCode(Number(employee_code), userData.org_id);
    
    const formObject = EmployeeFactory.toObject(savedEmployee);

    return formObject;
    // }
  }
}

module.exports = CreateEmployeeStrategies;
