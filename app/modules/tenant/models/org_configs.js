const { Model, DataTypes } = require('sequelize');

class OrgConfigs extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  OrgConfigs.init(
    {
      org_config_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      config_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 50],
        },
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
      config_data: {
        type: DataTypes.JSONB,
        allowNull: false,
        validate: {
          isValidJSON(value) {
            try {
              JSON.parse(JSON.stringify(value));
            } catch (e) {
              throw new Error('Invalid JSON format for config_data');
            }
          },
        },
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'OrgConfigs',
      tableName: 'org_configs',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'idx_org_configs_org_id',
          fields: ['org_id'],
        },
        {
          name: 'idx_org_configs_type',
          fields: ['config_type', 'entity_type'],
        },
        {
          name: 'org_configs_pkey',
          unique: true,
          fields: ['org_config_id'],
        },
      ],
    }
  );

  return OrgConfigs;
};
