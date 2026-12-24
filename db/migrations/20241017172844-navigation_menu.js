const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'navigation_menu',
      {
        menu_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the navigation menu item',
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the menu item',
        },
        icon: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Icon identifier for the menu item',
        },
        route: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'Route or URL for the menu item',
        },
        parent_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'navigation_menu',
            key: 'menu_id',
          },
          comment: 'References the parent menu item, if any',
        },
        display_order: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 0,
          comment: 'Order in which the menu item should be displayed',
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

    await queryInterface.addIndex('navigation_menu', ['parent_id'], {
      name: 'idx_navigation_menu_parent_id',
    });
    await queryInterface.addIndex('navigation_menu', ['display_order'], {
      name: 'idx_navigation_menu_display_order',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('navigation_menu');
  },
};
