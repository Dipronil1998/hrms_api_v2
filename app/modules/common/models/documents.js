const { Model, DataTypes } = require('sequelize');

class Documents extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Documents.init(
    {
      document_id: {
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
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
      },
      type_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'document_types',
          key: 'type_id',
        },
      },
      document_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      file_path: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      upload_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      expiry_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      is_verified: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'Documents',
      tableName: 'documents',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'documents_pkey',
          unique: true,
          fields: [{ name: 'document_id' }],
        },
        {
          name: 'idx_documents_employee_id_type_id',
          fields: [{ name: 'employee_id' }, { name: 'type_id' }],
        },
      ],
    }
  );

  return Documents;
};
