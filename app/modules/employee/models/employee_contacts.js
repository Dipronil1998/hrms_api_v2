const { Model, DataTypes } = require('sequelize');

class EmployeeContacts extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeeContacts.init(
    {
      contact_id: {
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
      address_type: {
        type: DataTypes.ENUM('present', 'permanent'),
        allowNull: true,
      },
      address_line1: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      address_line2: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      city: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      state: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      country: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      pincode: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'EmployeeContacts',
      tableName: 'employee_contacts',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'employee_contacts_pkey',
          unique: true,
          fields: [{ name: 'contact_id' }],
        },
      ],
    }
  );

  return EmployeeContacts;
};
