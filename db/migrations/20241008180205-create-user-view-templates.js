const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'user_view_templates',
      {
        template_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the view template',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'ID of the user associated with this template',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'ID of the organization associated with this template',
        },
        entity_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of entity this template is for',
        },
        template_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the template',
        },
        view_config: {
          type: Sequelize.JSONB,
          allowNull: false,
          comment: 'JSON configuration for the view template',
        },
        is_default: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
          comment: 'Indicates if this is the default template for the user',
        },
        is_system_default: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
          comment: 'Indicates if this is a system default template',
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

    await queryInterface.addIndex('user_view_templates', ['org_id'], {
      name: 'idx_user_view_templates_org_id',
    });

    await queryInterface.addIndex('user_view_templates', ['user_id'], {
      name: 'idx_user_view_templates_user_id',
    });

    await queryInterface.addIndex('user_view_templates', ['entity_type'], {
      name: 'idx_user_view_templates_entity_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('user_view_templates');
  },
};
