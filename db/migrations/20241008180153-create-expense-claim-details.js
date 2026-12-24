const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'expense_claim_details',
      {
        detail_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        claim_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'expense_claims',
            key: 'claim_id',
          },
        },
        expense_type: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        expense_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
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

    await queryInterface.addIndex('expense_claim_details', ['claim_id'], {
      name: 'idx_expense_claim_details_claim_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('expense_claim_details');
  },
};
