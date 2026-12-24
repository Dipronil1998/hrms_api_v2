const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable('employee_handbook', {
      handbook_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      employee_id: {
        type: Sequelize.INTEGER,
        references: { model: 'employees', key: 'employee_id' },
      },
      org_id: {
        type: Sequelize.INTEGER,
        references: { model: 'organizations', key: 'org_id' },
      },
      updated_by: {
        type: Sequelize.INTEGER,
        references: { model: 'employees', key: 'employee_id' },
      },
      task: {
        type: Sequelize.STRING,
      },
      section_name: {
        type: Sequelize.STRING,
      },
      content: {
        type: Sequelize.TEXT,
      },
      is_active: {
        type: Sequelize.BOOLEAN,
      },
      section_order: {
        type: Sequelize.INTEGER,
      },
      status: {
        type: Sequelize.ENUM('Pending', 'In Progress', 'Completed'),
      },
      due_date: {
        type: Sequelize.DATE,
      },
      completed_date: {
        type: Sequelize.DATE,
      },
      last_updated: {
        allowNull: true,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_handbook');
  },
};
