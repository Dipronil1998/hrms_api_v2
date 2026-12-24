const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'epf_masters',
      {
        epf_master_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        epf_master_name: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        epf_master_status: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        },
        parent_id: {
          type: Sequelize.INTEGER,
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
