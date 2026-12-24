const { Model, DataTypes } = require('sequelize');

class EmployeeCompliance extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeeCompliance.init(
    {
      compliance_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
      },
      compliance_type: {
        type: DataTypes.ENUM('EPF', 'ESI', 'PT', 'LWF', 'TDS'),
        allowNull: false,
      },
      identifier: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      additional_info: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'EmployeeCompliance',
      tableName: 'employee_compliance',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'employee_compliance_pkey',
          unique: true,
          fields: [{ name: 'compliance_id' }],
        },
      ],
    }
  );

  return EmployeeCompliance;
};
