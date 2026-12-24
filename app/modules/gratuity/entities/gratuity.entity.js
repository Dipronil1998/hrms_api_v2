class Gratuity {
  constructor({ gratuityActNo, gratuityType, coverageDate, status, orgId }) {
    
    this.gratuity_act_no = gratuityActNo;
    this.coverage_date = coverageDate;
    this.gratuity_type = gratuityType || null;
    this.status = status || false;
    this.org_id = orgId || null;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Gratuity;
