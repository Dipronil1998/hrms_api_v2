const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'job_postings',
      {
        job_posting_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        dept_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'departments',
            key: 'dept_id',
          },
        },
        job_title: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        job_description: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        location: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        positions_available: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        min_experience: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        salary_range_min: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        salary_range_max: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        post_date: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        closing_date: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        status: {
          type: Sequelize.ENUM('open', 'closed'),
          allowNull: false,
        },
        department: {
          type: Sequelize.STRING,
          allowNull: false,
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
        tableName: 'skills',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('job_postings');
  },
};
