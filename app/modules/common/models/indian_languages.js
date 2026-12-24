const { Model, DataTypes } = require('sequelize');

class IndianLanguages extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  IndianLanguages.init(
    {
      language_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      language_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      is_official: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'IndianLanguages',
      tableName: 'indian_languages',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'indian_languages_pkey',
          unique: true,
          fields: [{ name: 'language_id' }],
        },
        {
          name: 'idx_indian_languages_is_official',
          fields: [{ name: 'is_official' }],
        },
      ],
    }
  );

  return IndianLanguages;
};
