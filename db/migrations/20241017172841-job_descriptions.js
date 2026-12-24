const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'job_descriptions',
      {
        job_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the job description',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this job belongs to',
        },
        job_title: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Title of the job',
        },
        department: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Department the job belongs to',
        },
        responsibilities: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Detailed responsibilities of the job',
        },
        qualifications: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Required qualifications for the job',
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

    await queryInterface.addIndex('job_descriptions', ['org_id', 'job_title'], {
      name: 'idx_job_descriptions_org_title',
    });
    await queryInterface.addIndex('job_descriptions', ['department'], {
      name: 'idx_job_descriptions_department',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('job_descriptions');
  },
};
