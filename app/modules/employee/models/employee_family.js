const { Model, DataTypes } = require('sequelize');

class EmployeeFamily extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeeFamily.init(
    {
      family_id: {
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
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      relationship: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      date_of_birth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      aadhar_no: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      contact_no: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'EmployeeFamily',
      tableName: 'employee_family',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'employee_family_pkey',
          unique: true,
          fields: [{ name: 'family_id' }],
        },
      ],
    }
  );

  return EmployeeFamily;
};
