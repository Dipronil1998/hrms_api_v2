const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'indian_states',
      {
        state_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        state_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        state_code: {
          type: Sequelize.CHAR(2),
          allowNull: false,
        },
        is_union_territory: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
        },
        capital_city: {
          type: Sequelize.STRING,
          allowNull: true,
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('indian_states', ['state_code'], {
      name: 'idx_indian_states_state_code',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('indian_states');
  },
};
