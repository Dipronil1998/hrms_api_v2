class Designation {
  constructor({ orgId, designationName, status, dept_id }) {
    this.org_id = orgId;
    this.designation_name = designationName.toString();
    this.status = status;
    this.dept_id = dept_id || null;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Designation;
