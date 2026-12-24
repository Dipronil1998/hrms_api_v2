class Employee {
  constructor({
    user_id,
    org_id,
    employee_code,
    full_name,
    first_name,
    last_name,
    phone,
    alternative_phone,
    email,
    employment_type,
    provision_period_days,
    contract_start,
    contract_end,
    // contract_amount,
    branch_id,
    department_id,
    designation_id,
    date_of_birth,
    gender,
    blood_group,
    marital_status,
    join_date,
    exit_date,
    status,
    is_new_hire,
    search_vector,
    guardian_name,
    guardian_relationship,
    is_same_permanent,
    permanent_address,
    permanent_city,
    permanent_state,
    permanent_country,
    permanent_pincode,
    permanent_location,
    permanent_landmark,
    present_address,
    present_city,
    present_state,
    present_country,
    present_pincode,
    present_location,
    present_landmark,
    employment_status,
    personal_email,
    shift_type,
    salary_type
  }) {
    this.user_id = user_id;
    this.org_id = org_id;
    this.employee_code = employee_code;
    this.full_name = full_name || `${first_name} ${last_name}`;
    this.first_name = first_name;
    this.last_name = last_name;
    this.phone = phone;
    this.alternative_phone = alternative_phone || null;
    this.email = email;
    this.employment_type = employment_type;
    this.employment_status=employment_status;
    this.provision_period_days = provision_period_days;
    this.contract_start = contract_start;
    this.contract_end = contract_end;
    // this.contract_amount = contract_amount;
    this.branch_id = branch_id;
    this.department_id = department_id;
    this.designation_id = designation_id;
    this.date_of_birth = date_of_birth || null;
    this.gender = gender;
    this.blood_group = blood_group;
    this.marital_status = marital_status || null;
    this.join_date = join_date;
    this.exit_date = exit_date;
    this.status = status || 'active';
    this.is_new_hire = is_new_hire || false;
    this.search_vector = search_vector;
    this.guardian_name = guardian_name;
    this.guardian_relationship = guardian_relationship;
    this.is_same_permanent = is_same_permanent || false;
    
    // Addresses
    this.permanent_address = permanent_address;
    this.permanent_city = permanent_city;
    this.permanent_state = permanent_state;
    this.permanent_country = permanent_country;
    this.permanent_pincode = permanent_pincode;
    this.permanent_location = permanent_location;
    this.permanent_landmark = permanent_landmark;
    this.present_address = present_address || permanent_address;
    this.present_city = present_city || permanent_city;
    this.present_state = present_state || permanent_state;
    this.present_country = present_country || permanent_country;
    this.present_pincode = present_pincode || permanent_pincode;
    this.present_location = present_location || permanent_location;
    this.present_landmark = present_landmark || permanent_landmark;
    this.personal_email = personal_email;
    this.shift_type = shift_type;
    this.salary_type = salary_type;

    // Timestamps
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Employee;