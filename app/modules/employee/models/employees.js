const { Model, DataTypes, Sequelize } = require('sequelize');

class Employees extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Employees.init(
    {
      employee_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      employee_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      first_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      date_of_birth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      gender: {
        type: DataTypes.ENUM('male', 'female', 'other'),
        allowNull: true,
      },
      blood_group: {
        type: DataTypes.STRING(5),
        allowNull: true,
      },
      marital_status: {
        type: DataTypes.ENUM('single', 'married', 'divorced', 'widowed'),
        allowNull: true,
      },
      join_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      exit_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'onboarding', 'terminated'),
        allowNull: false,
      },
      is_new_hire: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
      },
      search_vector: {
        type: 'TSVECTOR',
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Employees',
      tableName: 'employees',
      schema: 'public',
      hasTrigger: true,
      timestamps: true,
      indexes: [
        {
          name: 'employees_pkey',
          unique: true,
          fields: [{ name: 'employee_id' }],
        },
        {
          name: 'idx_employees_org_id',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'idx_employees_search',
          fields: [{ name: 'search_vector' }],
        },
      ],
    }
  );

  return Employees;
};
