class Department {
  constructor({ deptName, orgId, status }) {
    this.dept_name = deptName.toString();
    this.org_id = orgId;
    this.status = status;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Department;
