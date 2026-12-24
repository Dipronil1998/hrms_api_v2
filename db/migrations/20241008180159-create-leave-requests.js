const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'leave_requests',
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
        leave_type_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'leave_types',
            key: 'leave_type_id',
          },
        },
        start_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        end_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        reason: {
          type: Sequelize.TEXT,
          allowNull: true,
        },
        status: {
          type: Sequelize.ENUM('pending', 'approved', 'rejected', 'cancelled'),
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

    await queryInterface.addIndex('leave_requests', ['employee_id', 'start_date', 'end_date'], {
      name: 'idx_leave_requests_employee_dates',
    });

    await queryInterface.addIndex('leave_requests', ['employee_id', 'status'], {
      name: 'idx_leave_requests_employee_id_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('leave_requests');
  },
};
