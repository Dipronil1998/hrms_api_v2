const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'indian_languages',
      {
        language_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        language_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        is_official: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('indian_languages', ['is_official'], {
      name: 'idx_indian_languages_is_official',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('indian_languages');
  },
};
