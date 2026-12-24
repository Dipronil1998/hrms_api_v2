const { Model, DataTypes } = require('sequelize');

class GeneralReimbursement extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  GeneralReimbursement.init(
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
          isNotFuture(value) {
            if (value > new Date()) {
              throw new Error('Start date cannot be in the future');
            }
          },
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
      receipt_number: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
    },
    {
      sequelize,
      modelName: 'GeneralReimbursement',
      tableName: 'general_reimbursement',
      schema: 'public',
      timestamps: true,
    }
  );

  return GeneralReimbursement;
};
