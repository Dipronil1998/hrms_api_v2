const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'expense_claims',
      {
        claim_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
        },
        travel_request_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'reimbursement',
            key: 'request_id',
          },
        },
        claim_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        total_amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        approved_amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        status: {
          type: Sequelize.ENUM('pending', 'approved', 'rejected', 'paid', 'reimbursed'),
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

    await queryInterface.addIndex('expense_claims', ['employee_id'], {
      name: 'idx_expense_claims_employee_id',
    });

    await queryInterface.addIndex('expense_claims', ['travel_request_id'], {
      name: 'idx_expense_claims_travel_request_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('expense_claims');
  },
};
