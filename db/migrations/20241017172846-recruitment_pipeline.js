const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'recruitment_pipeline',
      {
        pipeline_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the recruitment pipeline stage',
        },
        application_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'job_applications',
            key: 'application_id',
          },
          comment: 'References the job application',
        },
        stage: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Current stage in the recruitment process',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the application entered this stage',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date when the application left this stage',
        },
        status: {
          type: Sequelize.ENUM('completed', 'in_progress'),
          allowNull: false,
          defaultValue: 'in_progress',
          comment: 'Status of this pipeline stage',
        },
        notes: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Any notes or comments for this stage',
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

    await queryInterface.addIndex('recruitment_pipeline', ['application_id'], {
      name: 'idx_recruitment_pipeline_application_id',
    });
    await queryInterface.addIndex('recruitment_pipeline', ['stage', 'status'], {
      name: 'idx_recruitment_pipeline_stage_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('recruitment_pipeline');
  },
};
