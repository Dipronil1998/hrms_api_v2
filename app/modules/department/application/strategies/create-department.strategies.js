const DepartmentFactory = require('../factories/department.factory');
const Department = require('../../entities/department.entity');
const { validateCreateDepartment } = require('../../schemas/department.schema');

class CreateDepartmentStrategies {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(departmentData) {
    // Validate the input data using the department schema
    const validatedData = validateCreateDepartment(departmentData);

    // Create a new department entity using the validated data
    const department = new Department(validatedData);
    
    const isCheck = await this.departmentRepository.checkName(department.dept_name, department.org_id);
    if(!isCheck){
      throw new Error('Department already exists');
    }
    // Save the department entity to the database using the repository
    const savedDepartment = await this.departmentRepository.create(department);

    // Convert the saved department to a plain object using the factory
    const formObject = DepartmentFactory.toObject(savedDepartment);

    // Return the saved department in object form
    return formObject;
  }
}

module.exports = CreateDepartmentStrategies;
