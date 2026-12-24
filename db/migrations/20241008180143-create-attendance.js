const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'attendance',
      {
        attendance_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the attendance record',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          unique: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee for this attendance record',
        },
        date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
          comment: 'Date of the attendance record',
        },
        check_in: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
          comment: 'Time when the employee checked in',
        },
        check_out: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
          comment: 'Time when the employee checked out',
        },
        status: {
          type: Sequelize.ENUM('present', 'absent', 'half_day', 'on_leave'),
          allowNull: false,
          comment: 'Status of the attendance',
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

    await queryInterface.addIndex('attendance', ['employee_id', 'date'], {
      name: 'attendance_employee_id_date_idx',
      unique: false,
    });

    await queryInterface.addIndex('attendance', ['date'], {
      name: 'attendance_date_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('attendance');
  },
};
