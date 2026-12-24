const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'agent_invoices',
      {
        invoice_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          comment: 'Unique identifier for the invoice',
        },
        agent_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'agents',
            key: 'agent_id',
          },
          comment: 'References the agent for this invoice',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization for this invoice',
        },
        invoice_number: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          comment: 'Unique invoice number',
        },
        invoice_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
          comment: 'Date when the invoice was issued',
        },
        due_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
          comment: 'Due date for the invoice payment',
        },
        total_amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
          comment: 'Total amount for the invoice',
        },
        status: {
          type: Sequelize.ENUM('draft', 'sent', 'paid', 'overdue'),
          allowNull: false,
          comment: 'Status of the invoice',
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

    await queryInterface.addIndex('agent_invoices', ['agent_id'], {
      name: 'agent_invoices_agent_id_idx',
    });

    await queryInterface.addIndex('agent_invoices', ['org_id'], {
      name: 'agent_invoices_org_id_idx',
    });

    await queryInterface.addIndex('agent_invoices', ['status'], {
      name: 'agent_invoices_status_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('agent_invoices');
  },
};
