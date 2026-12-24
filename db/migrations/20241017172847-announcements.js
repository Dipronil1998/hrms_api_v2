const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'announcements',
      {
        announcement_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the announcement',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this announcement belongs to',
        },
        title: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Title of the announcement',
        },
        content: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Content of the announcement',
        },
        publish_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the announcement is published',
        },
        expiry_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date when the announcement expires',
        },
        is_active: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Active announcement',
          defaultValue: true,
        },
        created_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who created the announcement',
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

    await queryInterface.addIndex('announcements', ['org_id'], {
      name: 'idx_announcements_org_id',
    });
    await queryInterface.addIndex('announcements', ['publish_date'], {
      name: 'idx_announcements_publish_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('announcements');
  },
};
