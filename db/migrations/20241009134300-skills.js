const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'skills',
      {
        skill_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        skill_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        skill_type: {
          type: Sequelize.STRING,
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
        tableName: 'skills',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('skills');
  },
};
