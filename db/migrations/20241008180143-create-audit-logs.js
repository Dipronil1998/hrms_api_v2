const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'audit_logs',
      {
        log_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the audit log entry',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'ID of the user who performed the action',
        },
        table_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the table affected by the action',
        },
        entity_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the table affected by the action',
        },
        changes: {
          type: Sequelize.JSONB,
          allowNull: false,
          comment: 'Name of the table affected by the action',
        },
        record_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'ID of the record affected by the action',
        },
        action: {
          type: Sequelize.ENUM('INSERT', 'UPDATE', 'DELETE'),
          allowNull: false,
          comment: 'Type of action performed',
        },
        old_data: {
          type: Sequelize.JSONB,
          allowNull: true,
          comment: 'Previous state of the record (for UPDATE and DELETE)',
        },
        new_data: {
          type: Sequelize.JSONB,
          allowNull: true,
          comment: 'New state of the record (for INSERT and UPDATE)',
        },
        ip_address: {
          type: Sequelize.INET,
          allowNull: true,
          comment: 'IP address of the user who performed the action',
        },
        user_agent: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'User agent of the browser used to perform the action',
        },
        timestamp: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
          comment: 'Timestamp of when the action occurred',
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('audit_logs', ['user_id'], {
      name: 'idx_audit_logs_user_id',
    });

    await queryInterface.addIndex('audit_logs', ['table_name'], {
      name: 'idx_audit_logs_table_name',
    });

    await queryInterface.addIndex('audit_logs', ['timestamp'], {
      name: 'idx_audit_logs_timestamp',
    });

    await queryInterface.addIndex('audit_logs', ['new_data'], {
      name: 'idx_audit_logs_new_data',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('audit_logs');
  },
};
