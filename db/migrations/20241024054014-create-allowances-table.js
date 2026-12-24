const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'allowances',
      {
        allowance_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        allowance_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        slug: {
          type: Sequelize.STRING,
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
        allowance_type: {
          type: Sequelize.ENUM('percentage', 'fixed'),
          allowNull: false,
          defaultValue: 'percentage',
        },
        allowance_value: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        no_work_no_pay: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
        is_esi_wages: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
        is_epf_wages: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
        status: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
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

    await queryInterface.addIndex('allowances', ['slug'], {
      name: 'idx_allowances_slug',
    });

    await queryInterface.addIndex('allowances', ['org_id'], {
      name: 'idx_allowances_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('allowances');
  },
};
