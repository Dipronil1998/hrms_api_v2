const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'grievances',
      {
        grievance_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the grievance',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who filed the grievance',
        },
        grievance_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of grievance',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Detailed description of the grievance',
        },
        submission_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the grievance was submitted',
        },
        status: {
          type: Sequelize.ENUM('Submitted', 'Under Review', 'Resolved', 'Closed'),
          allowNull: false,
          defaultValue: 'Submitted',
          comment: 'Current status of the grievance',
        },
        resolution: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of the resolution, if any',
        },
        resolved_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date when the grievance was resolved',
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

    await queryInterface.addIndex('grievances', ['employee_id'], {
      name: 'idx_grievances_employee_id',
    });
    await queryInterface.addIndex('grievances', ['status'], {
      name: 'idx_grievances_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('grievances');
  },
};
