const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'leave_balances',
      {
        balance_id: {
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
        leave_type_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'leave_types',
            key: 'leave_type_id',
          },
        },
        year: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        total_leaves: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        used_leaves: {
          type: Sequelize.DECIMAL,
          allowNull: true,
          defaultValue: 0,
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

    await queryInterface.addIndex('leave_balances', ['employee_id', 'leave_type_id', 'year'], {
      name: 'idx_leave_balances_employee_leave_year',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('leave_balances');
  },
};
