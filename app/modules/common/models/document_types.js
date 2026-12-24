const { Model, DataTypes } = require('sequelize');

class DocumentTypes extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  DocumentTypes.init(
    {
      type_id: {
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
      type_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      is_mandatory: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'DocumentTypes',
      tableName: 'document_types',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'document_types_pkey',
          unique: true,
          fields: [{ name: 'type_id' }],
        },
      ],
    }
  );

  return DocumentTypes;
};
