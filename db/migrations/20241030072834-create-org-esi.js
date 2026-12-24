const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'org_esi',
      {
        org_esi_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        is_esi: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        esi_code: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        coverage_date: {
          type: Sequelize.DATE,
          allowNull: true,
        },
        employee_contribution: {
          type: Sequelize.DECIMAL(5, 2),
          allowNull: true,
        },
        employer_contribution: {
          type: Sequelize.DECIMAL(5, 2),
          allowNull: true,
        },
        esi_office: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        address: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        city: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        state: {
          type: Sequelize.INTEGER,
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
        location: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        is_including_employee_ctc: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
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

    await queryInterface.addIndex('org_esi', ['esi_code'], {
      name: 'idx_org_esi_esi_code',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('org_esi');
  },
};
