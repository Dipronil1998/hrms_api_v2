const { Model, DataTypes } = require('sequelize');

class LeaveTypes extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  LeaveTypes.init(
    {
      leave_type_id: {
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
      leave_type_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_paid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'LeaveTypes',
      tableName: 'leave_types',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'leave_types_pkey',
          unique: true,
          fields: [{ name: 'leave_type_id' }],
        },
      ],
    }
  );

  return LeaveTypes;
};
