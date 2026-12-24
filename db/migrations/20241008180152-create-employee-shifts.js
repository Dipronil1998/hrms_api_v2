const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_shifts',
      {
        employee_shift_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the employee shift',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee for this shift',
        },
        shift_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'shifts',
            key: 'shift_id',
          },
          comment: 'References the shift assigned to the employee',
        },
        start_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
          comment: 'Start date of the shift assignment',
        },
        end_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
          comment: 'End date of the shift assignment (if applicable)',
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

    await queryInterface.addIndex('employee_shifts', ['employee_id'], {
      name: 'employee_shifts_employee_id_idx',
    });

    await queryInterface.addIndex('employee_shifts', ['shift_id'], {
      name: 'employee_shifts_shift_id_idx',
    });

    await queryInterface.addIndex('employee_shifts', ['start_date', 'end_date'], {
      name: 'employee_shifts_date_range_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_shifts');
  },
};
