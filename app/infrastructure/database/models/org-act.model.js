const BaseModel = require('./base.model');

class OrgAct extends BaseModel {
  static tableName = 'org_acts';

  static columns = {
    org_act_id: {
      type: 'integer',
      primaryKey: true,
    },
    org_id: {
      type: 'integer',
    },
    act_name: {
      type: 'string',
    },
    reg_no: {
      type: 'string',
    },
    created_at: {
      type: 'string',
    },
    updated_at: {
      type: 'timestamp',
    },
  };

  static relationships = {
    organization: {
      model: 'organization',
      relationship: 'belongsTo',
      foreignKey: 'org_id',
      targetKey: 'org_id',
    },
  };
}

module.exports = OrgAct;
