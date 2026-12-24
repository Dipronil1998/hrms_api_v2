const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_contacts',
      {
        contact_id: {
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
        address_type: {
          type: Sequelize.ENUM('present', 'permanent'),
          allowNull: true,
        },
        address_line1: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        address_line2: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        city: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        state: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        country: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        pincode: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        phone: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        email: {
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

    await queryInterface.addIndex('employee_contacts', ['employee_id'], {
      name: 'idx_employee_contacts_employee_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_contacts');
  },
};
