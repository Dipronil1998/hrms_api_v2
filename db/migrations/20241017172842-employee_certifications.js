const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_certifications',
      {
        certification_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the employee certification',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who holds the certification',
        },
        certification_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the certification',
        },
        issuing_organization: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Organization that issued the certification',
        },
        issue_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the certification was issued',
        },
        expiry_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Expiration date of the certification, if applicable',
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

    await queryInterface.addIndex('employee_certifications', ['employee_id'], {
      name: 'idx_employee_certifications_employee_id',
    });
    await queryInterface.addIndex('employee_certifications', ['certification_name'], {
      name: 'idx_employee_certifications_name',
    });
    await queryInterface.addIndex('employee_certifications', ['expiry_date'], {
      name: 'idx_employee_certifications_expiry_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_certifications');
  },
};
