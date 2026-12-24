const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'user_ui_preferences',
      {
        preference_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the UI preference',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'ID of the user associated with this preference',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'ID of the organization associated with this preference',
        },
        preference_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of UI preference',
        },
        preference_value: {
          type: Sequelize.JSONB,
          allowNull: false,
          comment: 'JSON value of the UI preference',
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

    await queryInterface.addIndex('user_ui_preferences', ['org_id'], {
      name: 'idx_user_ui_preferences_org_id',
    });

    await queryInterface.addIndex('user_ui_preferences', ['user_id'], {
      name: 'idx_user_ui_preferences_user_id',
    });

    await queryInterface.addIndex('user_ui_preferences', ['preference_type'], {
      name: 'idx_user_ui_preferences_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('user_ui_preferences');
  },
};
