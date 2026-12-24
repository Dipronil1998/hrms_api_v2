const Employee = require('../../entities/employee.entity');
const { validateCreateEmployee, validateUpdateEmployee } = require('../../schemas/employee.schema');
const EmployeeFactory = require('../factories/employee.factories');

class UpdateEmployeeUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(employeeData, id, userData,file) {
    const checkEmployee = await this.employeeRepository.getById(id);
    if (!checkEmployee) {
      throw new Error('Employee not found');
    }

    const validatedData = validateUpdateEmployee(employeeData);
    // console.log(validatedData, "validatedData",file);

    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
    }

    let employee = new Employee(validatedData);

    employee = {
      ...employee,
      org_id: userData.org_id,
      user_id: userData.user_id,
      employee_image: validatedData?.path
    }
    // console.log(employee, "employee");

    // const getEmail = await this.employeeRepository.getEmployeeInfoByEmail(userData.org_id, employee.email, id);

    // if (getEmail) {
    //   throw new Error("An employee with this email address already exists. Please use a different email.");
    // }

    const getPhone = await this.employeeRepository.getEmployeeInfoByPhone(userData.org_id, employee.phone, id);

    if (getPhone) {
      throw new Error("An employee with this phone address already exists. Please use a different phone.");
    }

    const savedEmployee = await this.employeeRepository.update(employee, id);

    const formObject = EmployeeFactory.toObject(savedEmployee);

    return formObject;
  }
}

module.exports = UpdateEmployeeUseCase;
