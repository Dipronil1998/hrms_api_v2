const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable('employee_goals', {
      goal_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      employee_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'employees', key: 'employee_id' },
      },
      title: Sequelize.STRING,
      description: Sequelize.TEXT,
      start_date: Sequelize.DATEONLY,
      end_date: Sequelize.DATEONLY,
      status: Sequelize.STRING,
      weight: Sequelize.DECIMAL(3, 2),
      achieved_percentage: Sequelize.DECIMAL(5, 2),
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
    });
  },
  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_goals');
  },
};
