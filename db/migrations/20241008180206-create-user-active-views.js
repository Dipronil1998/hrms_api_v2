const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'user_active_views',
      {
        active_view_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the active view',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'ID of the user associated with this active view',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'ID of the organization associated with this active view',
        },
        entity_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of entity this view is for',
        },
        template_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'user_view_templates',
            key: 'template_id',
          },
          comment: 'ID of the template used for this view',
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

    await queryInterface.addIndex('user_active_views', ['org_id'], {
      name: 'idx_user_active_views_org_id',
    });

    await queryInterface.addIndex('user_active_views', ['user_id'], {
      name: 'idx_user_active_views_user_id',
    });

    await queryInterface.addIndex('user_active_views', ['entity_type'], {
      name: 'idx_user_active_views_entity_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('user_active_views');
  },
};
