const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'travel_reimbursement',
      {
        request_id: {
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
        purpose: {
          type: Sequelize.STRING(255),
          allowNull: false,
        },
        start_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        end_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        destination: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        estimated_cost: {
          type: Sequelize.DECIMAL,
          allowNull: true,
        },
        status: {
          type: Sequelize.ENUM('pending', 'approved', 'rejected', 'completed'),
          allowNull: false,
        },
        type: {
          type: Sequelize.STRING,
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

    await queryInterface.addIndex('travel_reimbursement', ['employee_id'], {
      name: 'idx_travel_reimbursement_employee_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    try {
      await queryInterface.dropTable('travel_reimbursements');
    } catch (error) {
      console.error('Error dropping travel_reimbursements table:', error);
      throw error;
    }
  },
};
