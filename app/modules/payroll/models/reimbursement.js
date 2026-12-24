const { Model, DataTypes } = require('sequelize');

class Reimbursement extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Reimbursement.init(
    {
      request_id: {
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
      purpose: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [3, 255],
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isAfterStartDate(value) {
            if (value < this.start_date) {
              throw new Error('End date must be after start date');
            }
          },
        },
      },
      destination: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [2, 100],
        },
      },
      estimated_cost: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected', 'completed'),
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [2, 100],
        },
      },
    },
    {
      sequelize,
      modelName: 'Reimbursement',
      tableName: 'reimbursement',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'travel_requests_pkey',
          unique: true,
          fields: ['request_id'],
        },
      ],
    }
  );

  return Reimbursement;
};
