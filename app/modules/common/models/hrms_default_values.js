const { Model, DataTypes } = require('sequelize');

class HrmsDefaultValues extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  HrmsDefaultValues.init(
    {
      default_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      segment: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      key: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      value: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      data_type: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'HrmsDefaultValues',
      tableName: 'hrms_default_values',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'hrms_default_values_pkey',
          unique: true,
          fields: [{ name: 'default_id' }],
        },
        {
          name: 'idx_unique_default_value',
          unique: true,
          fields: [{ name: 'segment' }, { name: 'category' }, { name: 'key' }],
        },
      ],
    }
  );

  return HrmsDefaultValues;
};
