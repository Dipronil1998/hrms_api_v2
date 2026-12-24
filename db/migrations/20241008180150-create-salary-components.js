const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'salary_components',
      {
        component_id: {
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
        component_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        component_type: {
          type: Sequelize.ENUM('earning', 'deduction'),
          allowNull: false,
        },
        is_taxable: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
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

    await queryInterface.addIndex('salary_components', ['org_id'], {
      name: 'idx_salary_components_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('salary_components');
  },
};
