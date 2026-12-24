const { Model, DataTypes } = require('sequelize');

class Gratuity extends Model {}

module.exports = (sequelize) => {
  Gratuity.init(
    {
      gratuity_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the gratuity',
      },
      gratuity_act_no: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true, // Changed to just 'true' for uniqueness
        comment: 'Act number of the gratuity',
      },
      gratuity_type: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Identifier for the associated gratuity type',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'Identifier for the associated organization',
      },
      coverage_date: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Date for which the gratuity coverage applies',
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        comment: 'Status indicating if the gratuity is active',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the gratuity was created',
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Timestamp when the gratuity was last updated',
      },
    },
    {
      sequelize,
      modelName: 'Gratuity',
      tableName: 'gratuities',
      schema: 'public',
      timestamps: true,
      underscored: true,

      // Hooks
      hooks: {
        beforeCreate: async () => {},
        beforeUpdate: async () => {
          // if (gratuity.changed('gratuity_act_no')) {
          // }
        },
      },

      // Instance method: exclude certain fields in toJSON
      toJSON() {
        const values = { ...this.get() };
        delete values.updated_at; // Example of exclusion
        return values;
      },
    }
  );

  return Gratuity;
};
