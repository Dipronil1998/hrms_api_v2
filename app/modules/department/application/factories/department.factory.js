const Department = require('../../entities/department.entity');

class DepartmentFactory {
  static fromObject(obj) {
    return new Department(obj);
  }

  static toObjectData(department) {
    return department[0]
  }

  static toObject(department) {
    return {
      department_id: department.dept_id,
      org_id: department.org_id,
      name: department.dept_name.toString(),
      status: department.status,
      created_at: department.created_at.toISOString(),
      updated_at: department.updated_at.toISOString(),
    };
  }

  static toArrayObject(departmentData) {
    const { data, pagination } = departmentData;

    const departmentArray = data.map((department) => ({
      department_id: department.dept_id,
      orgId: department.org_id,
      deptName: department.dept_name.toString(),
      status: department.status,
      created_at: department.created_at.toISOString(),
      updated_at: department.updated_at.toISOString(),
    }));

    return {
      departments: departmentArray,
      total: pagination,
    };
  }
}

module.exports = DepartmentFactory;
