const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable('review_criteria', {
      criterion_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      review_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'performance_reviews', key: 'review_id' },
      },
      criterion: Sequelize.STRING,
      weight: Sequelize.DECIMAL(3, 2),
      score: Sequelize.DECIMAL(3, 2),
      comments: Sequelize.TEXT,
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
    });
  },
  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('review_criteria');
  },
};
