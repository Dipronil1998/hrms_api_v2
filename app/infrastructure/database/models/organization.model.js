const BaseModel = require('./base.model');

class Organization extends BaseModel {
  static tableName = 'organizations';

  static columns = {
    org_id: {
      type: 'integer',
      primaryKey: true,
    },
    org_name: {
      type: 'string',
    },
    registration_type: {
      type: 'string',
    },
    industry_type: {
      type: 'string',
    },
    email: {
      type: 'string',
    },
    phone: {
      type: 'string',
    },
    landline: {
      type: 'string',
    },
    pan: {
      type: 'string',
    },
    is_allow_lwf: {
      type: 'boolean',
    },
    created_at: {
      type: 'timestamp',
    },
    updated_at: {
      type: 'timestamp',
    },
    domain_name: {
      type: 'string',
    },
    tan_no: {
      type: 'string',
    },
    domain_authorization: {
      type: 'boolean',
    },
    date_of_org: {
      type: 'timestamp',
    },
    payment_type: {
      type: 'string',
    },
    wages_type: {
      type: 'string',
    },
    address: {
      type: 'string',
    },
    locality: {
      type: 'string',
    },
    city: {
      type: 'string',
    },
    state: {
      type: 'integer',
    },
    country: {
      type: 'string',
    },
    pincode: {
      type: 'integer',
    },
    landmark: {
      type: 'string',
    },
    logo: {
      type: 'string',
    },
    path: {
      type: 'string',
    },
    wages_days: {
      type: 'integer'
    },
  };

  static relationships = {
    org_acts: {
      relationship: 'hasMany',
      foreignKey: 'org_id',
      sourceKey: 'org_id',
      model: 'org_acts',
    },
    // Add other relationships
  };
}

module.exports = Organization;
