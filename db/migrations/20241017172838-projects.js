const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'projects',
      {
        project_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the project',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this project belongs to',
        },
        project_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the project',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Detailed description of the project',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Start date of the project',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'End date of the project',
        },
        status: {
          type: Sequelize.ENUM('Planning', 'In Progress', 'Completed', 'On Hold'),
          allowNull: false,
          defaultValue: 'Planning',
          comment: 'Current status of the project',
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

    await queryInterface.addIndex('projects', ['org_id'], {
      name: 'idx_projects_org_id',
    });
    await queryInterface.addIndex('projects', ['status'], {
      name: 'idx_projects_status',
    });
    await queryInterface.addIndex('projects', ['start_date', 'end_date'], {
      name: 'idx_projects_date_range',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('projects');
  },
};
