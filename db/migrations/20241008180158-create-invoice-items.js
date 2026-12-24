const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'invoice_items',
      {
        item_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        invoice_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'agent_invoices',
            key: 'invoice_id',
          },
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: false,
        },
        quantity: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        unit_price: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        total_price: {
          type: Sequelize.DECIMAL,
          allowNull: false,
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

    await queryInterface.addIndex('invoice_items', ['invoice_id'], {
      name: 'idx_invoice_items_invoice_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('invoice_items');
  },
};
