const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'training_skills',
      {
        training_skill_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        training_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'trainings',
            key: 'training_id',
          },
        },
        skill_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'skills',
            key: 'skill_id',
          },
        },
      },
      {
        tableName: 'training_skills',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('training_skills');
  },
};
