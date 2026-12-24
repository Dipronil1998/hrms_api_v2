const { Model, DataTypes } = require('sequelize');

class Allowance extends Model {}

module.exports = (sequelize) => {
  Allowance.init(
    {
      allowance_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the allowance',
      },
      allowance_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: 'allowances_allowance_name_key',
        comment: 'Name of the allowance',
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: 'allowances_slug_key',
        comment: 'Slug for the allowance',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'Identifier for the associated organization',
      },
      allowance_type: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'percentage',
        comment: 'Type of allowance: true for percentage, false for fixed',
      },
      allowance_value: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Value of the allowance',
      },
      no_work_no_pay: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Indicates if "No Work No Pay" is applicable',
      },
      is_esi_wages: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Indicates if the allowance is part of ESI wages',
      },
      is_epf_wages: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Indicates if the allowance is part of EPF wages',
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Status of the allowance (active or inactive)',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the allowance was created',
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the allowance was last updated',
      },
    },
    {
      sequelize,
      modelName: 'Allowance',
      tableName: 'allowances',
      schema: 'public',
      timestamps: true,
      underscored: true,

      // Hooks
      hooks: {
        beforeCreate: async () => {},
        beforeUpdate: async () => {
          // if (allowance.changed('allowance_name')) {
          // }
        },
      },

      // Instance methods
      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          return values;
        },
      },

      // Class methods
      classMethods: {
        findByName(name) {
          return this.findOne({
            where: { allowance_name: name },
          });
        },
      },
    }
  );

  return Allowance;
};
