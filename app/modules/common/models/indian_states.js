const { Model, DataTypes } = require('sequelize');

class IndianStates extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  IndianStates.init(
    {
      state_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      state_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      state_code: {
        type: DataTypes.CHAR(2),
        allowNull: false,
      },
      is_union_territory: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      capital_city: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'IndianStates',
      tableName: 'indian_states',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'indian_states_pkey',
          unique: true,
          fields: [{ name: 'state_id' }],
        },
        {
          name: 'idx_indian_states_state_code',
          fields: [{ name: 'state_code' }],
        },
      ],
    }
  );

  return IndianStates;
};
