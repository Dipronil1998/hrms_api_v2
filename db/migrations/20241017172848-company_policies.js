const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'company_policies',
      {
        policy_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the company policy',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this policy belongs to',
        },
        policy_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the policy',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Detailed description of the policy',
        },
        effective_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date from which the policy is effective',
        },
        last_updated: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the policy was last updated',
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

    await queryInterface.addIndex('company_policies', ['org_id'], {
      name: 'idx_company_policies_org_id',
    });
    await queryInterface.addIndex('company_policies', ['effective_date'], {
      name: 'idx_company_policies_effective_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('company_policies');
  },
};
