const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'report_templates',
      {
        template_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
        },
        template_data: {
          type: Sequelize.JSONB,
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
    await queryInterface.dropTable('report_templates');
  },
};
