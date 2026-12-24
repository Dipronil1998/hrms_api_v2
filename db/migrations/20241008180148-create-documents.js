const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'documents',
      {
        document_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
        },
        type_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'document_types',
            key: 'type_id',
          },
        },
        document_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        file_path: {
          type: Sequelize.STRING(255),
          allowNull: false,
        },
        upload_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        expiry_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        is_verified: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        created_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        updated_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('documents', ['employee_id', 'type_id'], {
      name: 'idx_documents_employee_id_type_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('documents');
  },
};
