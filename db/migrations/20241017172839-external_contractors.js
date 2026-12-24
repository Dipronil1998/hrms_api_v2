const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'external_contractors',
      {
        contractor_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the external contractor',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization the contractor is working with',
        },
        contractor_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the contractor company or individual',
        },
        contact_person: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Name of the primary contact person',
        },
        email: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Email address of the contractor',
        },
        phone: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Phone number of the contractor',
        },
        service_provided: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of service provided by the contractor',
        },
        contract_start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Start date of the contract',
        },
        contract_end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'End date of the contract',
        },
        status: {
          type: Sequelize.ENUM('Active', 'Inactive', 'Pending Renewal'),
          allowNull: false,
          defaultValue: 'Active',
          comment: 'Current status of the contractor',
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

    await queryInterface.addIndex('external_contractors', ['org_id'], {
      name: 'idx_external_contractors_org_id',
    });
    await queryInterface.addIndex('external_contractors', ['status'], {
      name: 'idx_external_contractors_status',
    });
    await queryInterface.addIndex(
      'external_contractors',
      ['contract_start_date', 'contract_end_date'],
      {
        name: 'idx_external_contractors_date_range',
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('external_contractors');
  },
};
