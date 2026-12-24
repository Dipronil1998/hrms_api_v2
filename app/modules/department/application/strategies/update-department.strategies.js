const DepartmentFactory = require('../factories/department.factory');
const Department = require('../../entities/department.entity');
const { validateUpdateDepartment } = require('../../schemas/department.schema');

class UpdateDepartmentUseCase {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(departmentData, orgId, deptId) {
    const validate = validateUpdateDepartment(departmentData);
    validate.orgId = orgId

    const departmentDatas = new Department(validate);

    const checkDeptIsUsed = await this.departmentRepository.findDepartmentIsUsed(orgId, deptId);
    
    if (Array.isArray(checkDeptIsUsed) && checkDeptIsUsed.length > 0) {
      throw new Error("You can't update this department because it is already in use somewhere.")
    }

    const findDepartments = await this.departmentRepository.findById(orgId, deptId);
    if (!findDepartments) {
      throw new Error('Department not found');
    }

    const isCheck = await this.departmentRepository.checkName(departmentDatas.dept_name, departmentDatas.org_id,deptId);
    if(!isCheck){
      throw new Error('Department already exists');
    }

    const updateDepartment = await this.departmentRepository.update(departmentDatas, orgId, deptId);
    const toObject = DepartmentFactory.toObjectData(updateDepartment);

    return toObject;
  }
}

module.exports = UpdateDepartmentUseCase;
