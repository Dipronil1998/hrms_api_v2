const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_salary_structure',
      {
        structure_id: {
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
        component_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'salary_components',
            key: 'component_id',
          },
        },
        amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        effective_from: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        effective_to: {
          type: Sequelize.DATEONLY,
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

    await queryInterface.addIndex(
      'employee_salary_structure',
      ['employee_id', 'effective_from', 'effective_to'],
      {
        name: 'idx_employee_salary_structure_employee_dates',
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_salary_structure');
  },
};
