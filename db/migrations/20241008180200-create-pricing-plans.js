const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'pricing_plans',
      {
        plan_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        plan_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        price_per_employee: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        features: {
          type: Sequelize.JSONB,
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

    await queryInterface.addIndex('pricing_plans', ['plan_name'], {
      name: 'idx_pricing_plans_plan_name',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('pricing_plans');
  },
};
