const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_self_service_configs',
      {
        config_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the self-service configuration',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this configuration belongs to',
        },
        config_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the self-service configuration',
        },
        is_enabled: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          comment: 'Whether this self-service feature is enabled',
        },
        requires_approval: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          comment: 'Whether changes made through this feature require approval',
        },
        approver_role: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Role required to approve changes, if approval is needed',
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

    await queryInterface.addIndex('employee_self_service_configs', ['org_id'], {
      name: 'idx_employee_self_service_configs_org_id',
    });
    await queryInterface.addIndex('employee_self_service_configs', ['config_name'], {
      name: 'idx_employee_self_service_configs_name',
    });
    await queryInterface.addIndex('employee_self_service_configs', ['is_enabled'], {
      name: 'idx_employee_self_service_configs_is_enabled',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_self_service_configs');
  },
};
