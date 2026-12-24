const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'dashboard_widgets',
      {
        widget_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the dashboard widget',
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the widget',
        },
        component: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Component name for rendering the widget',
        },
        default_size: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Default size of the widget',
        },
        default_position: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Default position of the widget on the dashboard',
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

    await queryInterface.addIndex('dashboard_widgets', ['name'], {
      name: 'idx_dashboard_widgets_name',
      unique: false,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('dashboard_widgets');
  },
};
