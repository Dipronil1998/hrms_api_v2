class Ownership {
  constructor({ orgId, name, phone, email, designation, identityNo, pan }) {
    this.org_id = orgId || null;
    this.name = name.toString();
    this.phone = phone;
    this.email = email.toString();
    this.designation = designation.toString();
    this.identity_no = identityNo.toString();
    this.pan = pan.toString();
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Ownership;
