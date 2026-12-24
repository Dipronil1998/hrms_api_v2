const { Model, DataTypes } = require('sequelize');

class SalaryComponents extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  SalaryComponents.init(
    {
      component_id: {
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
      component_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [2, 50],
        },
      },
      component_type: {
        type: DataTypes.ENUM('earning', 'deduction'),
        allowNull: false,
      },
      is_taxable: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'SalaryComponents',
      tableName: 'salary_components',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'salary_components_pkey',
          unique: true,
          fields: ['component_id'],
        },
      ],
    }
  );

  return SalaryComponents;
};
