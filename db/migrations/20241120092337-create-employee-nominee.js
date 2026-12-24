const { Sequelize } = require('sequelize');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.createTable(
      'employee_nominee',
      {
        nominee_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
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
          allowNull: false,
        },
        contact_no: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        percentage_of_benefit: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        address: {
          type: Sequelize.TEXT,
          allowNull: false,
        },
        attachment: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        bank_name: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        account_number: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        ifcs: {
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
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('employee_nominee');
  },
};
