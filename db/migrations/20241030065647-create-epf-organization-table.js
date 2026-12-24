const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'epf_organizations',
      {
        epf_organization_id: {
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
        epf_organization_number: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_status: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_coverage_date: {
          type: Sequelize.DATE,
          allowNull: true,
        },
        epf_organization_employee_contribution: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_employer_contribution: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_office: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_address: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_city: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_state: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        epf_organization_country: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        epf_organization_pin_code: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_location: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_organization_master: {
          type: Sequelize.JSON,
          allowNull: true,
        },
        epf_organization_is_disabled: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('epf_masters');
  },
};
