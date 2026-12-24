const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_positions',
      {
        position_id: {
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
        dept_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'departments',
            key: 'dept_id',
          },
        },
        designation_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'designations',
            key: 'designation_id',
          },
        },
        salary_grade: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        start_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        end_date: {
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
        position_title: {
          type: Sequelize.STRING,
          allowNull: false,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('employee_positions', ['employee_id'], {
      name: 'idx_employee_positions_employee_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_positions');
  },
};
