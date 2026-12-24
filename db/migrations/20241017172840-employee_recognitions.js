const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_recognitions',
      {
        recognition_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the employee recognition',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee being recognized',
        },
        recognition_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of recognition (e.g., Employee of the Month, Outstanding Performance)',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Detailed description of the recognition',
        },
        date_awarded: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the recognition was awarded',
        },
        awarded_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who awarded the recognition',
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

    await queryInterface.addIndex('employee_recognitions', ['employee_id'], {
      name: 'idx_employee_recognitions_employee_id',
    });
    await queryInterface.addIndex('employee_recognitions', ['recognition_type'], {
      name: 'idx_employee_recognitions_type',
    });
    await queryInterface.addIndex('employee_recognitions', ['date_awarded'], {
      name: 'idx_employee_recognitions_date_awarded',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_recognitions');
  },
};
