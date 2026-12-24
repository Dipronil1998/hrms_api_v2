const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'organizational_chart',
      {
        chart_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the organizational chart entry',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee in this position',
        },
        manager_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the manager of this employee',
        },
        department_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'departments',
            key: 'dept_id',
          },
          comment: 'References the department of this position',
        },
        position_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employee_positions',
            key: 'position_id',
          },
          comment: 'References of this position',
        },
        level: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Hierarchical level in the organization',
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

    await queryInterface.addIndex('organizational_chart', ['employee_id'], {
      name: 'idx_organizational_chart_employee_id',
      unique: false,
    });
    await queryInterface.addIndex('organizational_chart', ['manager_id'], {
      name: 'idx_organizational_chart_manager_id',
    });
    await queryInterface.addIndex('organizational_chart', ['department_id'], {
      name: 'idx_organizational_chart_department_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('organizational_chart');
  },
};
