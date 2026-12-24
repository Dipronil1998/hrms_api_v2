const { Model, DataTypes } = require('sequelize');

class PayslipDetails extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  PayslipDetails.init(
    {
      detail_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      payslip_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'payslips',
          key: 'payslip_id',
        },
      },
      component_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'salary_components',
          key: 'component_id',
        },
      },
      amount: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
    },
    {
      sequelize,
      modelName: 'PayslipDetails',
      tableName: 'payslip_details',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'payslip_details_pkey',
          unique: true,
          fields: ['detail_id'],
        },
      ],
    }
  );

  return PayslipDetails;
};
