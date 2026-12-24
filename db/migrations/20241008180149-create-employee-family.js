const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_family',
      {
        family_id: {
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
        name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        relationship: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        date_of_birth: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        aadhar_no: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        contact_no: {
          type: Sequelize.STRING,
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

    await queryInterface.addIndex('employee_family', ['employee_id'], {
      name: 'idx_employee_family_employee_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_family');
  },
};
