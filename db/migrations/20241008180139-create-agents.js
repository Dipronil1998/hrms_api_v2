const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'agents',
      {
        agent_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the agent',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'References the user associated with this agent',
        },
        company_name: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: "Name of the agent's company",
        },
        markup_percentage: {
          type: Sequelize.DECIMAL,
          allowNull: true,
          comment: 'Markup percentage for the agent',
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

    await queryInterface.addIndex('agents', ['user_id'], {
      name: 'agents_user_id_idx',
    });

    await queryInterface.addIndex('agents', ['company_name'], {
      name: 'agents_company_name_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('agents');
  },
};
