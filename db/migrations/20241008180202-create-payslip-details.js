const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'payslip_details',
      {
        detail_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        payslip_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'payslips',
            key: 'payslip_id',
          },
        },
        component_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'salary_components',
            key: 'component_id',
          },
        },
        amount: {
          type: Sequelize.DECIMAL,
          allowNull: false,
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

    await queryInterface.addIndex('payslip_details', ['payslip_id'], {
      name: 'idx_payslip_details_payslip_id',
    });

    await queryInterface.addIndex('payslip_details', ['component_id'], {
      name: 'idx_payslip_details_component_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('payslip_details');
  },
};
