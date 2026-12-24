const Employee = require('../../entities/employee.entity');

class EmployeeFactory {
  static leaveInfotoObject(obj) {
    return obj;
  }

  static fromObject(obj) {
    return new Employee(obj);
  }

  static toObjectData(employee) {
    return employee[0]; 
  }

  static toObject(employee) {
    return {
      employee_id: employee.employee_id,
      user_id: employee.user_id,
      org_id: employee.org_id,
      logo:employee.employee_image,
      employee_code: employee.employee_code,
      full_name: employee.full_name,
      first_name: employee.first_name,
      last_name: employee.last_name,
      phone: employee.phone,
      alternative_phone: employee.alternative_phone,
      email: employee.email,
      employment_type: employee.employment_type,
      provision_period_days: employee.provision_period_days,
      contract_start: employee.contract_start,
      contract_end: employee.contract_end,
      // contract_amount: employee.contract_amount,
      branch_id: employee.branch_id,
      department_id: employee.department_id,
      designation_id: employee.designation_id,
      date_of_birth: employee.date_of_birth,
      gender: employee.gender,
      blood_group: employee.blood_group,
      marital_status: employee.marital_status,
      join_date: employee.join_date,
      exit_date: employee.exit_date,
      status: employee.status,
      is_new_hire: employee.is_new_hire,
      search_vector: employee.search_vector,
      guardian_name: employee.guardian_name,
      guardian_relationship: employee.guardian_relationship,
      is_same_permanent: employee.is_same_permanent,
      permanent_address: employee.permanent_address,
      permanent_city: employee.permanent_city,
      permanent_state: employee.permanent_state,
      permanent_country: employee.permanent_country,
      permanent_pincode: employee.permanent_pincode,
      permanent_location: employee.permanent_location,
      permanent_landmark: employee.permanent_landmark,
      present_address: employee.present_address,
      present_city: employee.present_city,
      present_state: employee.present_state,
      present_country: employee.present_country,
      present_pincode: employee.present_pincode,
      present_location: employee.present_location,
      present_landmark: employee.present_landmark,
      employment_status: employee.employment_status,
      personal_email: employee.personal_email,
      shift_type: employee.shift_type,
      salary_type: employee.salary_type,
      created_at: employee.created_at,
      updated_at: employee.updated_at,
    };
  }

  static toArrayObject(employeeData) {
    const { data, pagination } = employeeData;

    const employeeArray = data.map((employee) => ({
      employee_id: employee.employee_id,
      user_id: employee.user_id,
      org_id: employee.org_id,
      employee_code: employee.employee_code,
      full_name: employee.full_name,
      first_name: employee.first_name,
      last_name: employee.last_name,
      phone: employee.phone,
      alternative_phone: employee.alternative_phone,
      email: employee.email,
      employment_type: employee.employment_type,
      provision_period_days: employee.provision_period_days,
      contract_start: employee.contract_start,
      contract_end: employee.contract_end,
      // contract_amount: employee.contract_amount,
      branch_id: employee.branch_id,
      department_id: employee.department_id,
      designation_id: employee.designation_id,
      date_of_birth: employee.date_of_birth,
      gender: employee.gender,
      blood_group: employee.blood_group,
      marital_status: employee.marital_status,
      join_date: employee.join_date,
      exit_date: employee.exit_date,
      status: employee.status,
      salary_type: employee.salary_type,
      is_new_hire: employee.is_new_hire,
      search_vector: employee.search_vector,
      guardian_name: employee.guardian_name,
      guardian_relationship: employee.guardian_relationship,
      is_same_permanent: employee.is_same_permanent,
      permanent_address: employee.permanent_address,
      permanent_city: employee.permanent_city,
      permanent_state: employee.permanent_state,
      permanent_country: employee.permanent_country,
      permanent_pincode: employee.permanent_pincode,
      permanent_location: employee.permanent_location,
      permanent_landmark: employee.permanent_landmark,
      present_address: employee.present_address,
      present_city: employee.present_city,
      present_state: employee.present_state,
      present_country: employee.present_country,
      present_pincode: employee.present_pincode,
      present_location: employee.present_location,
      present_landmark: employee.present_landmark,
      created_at: employee.created_at,
      updated_at: employee.updated_at,
    }));

    return {
      employees: employeeArray,
      total: pagination,
    };
  }
}

module.exports = EmployeeFactory;
