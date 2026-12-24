const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_referrals',
      {
        referral_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the employee referral',
        },
        referrer_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who made the referral',
        },
        referred_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the referred candidate',
        },
        referred_email: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Email of the referred candidate',
        },
        referred_phone: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Phone number of the referred candidate',
        },
        job_opening_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'job_postings',
            key: 'job_posting_id',
          },
          comment: 'References the job opening the candidate is referred for',
        },
        status: {
          type: Sequelize.ENUM('Submitted', 'Under Review', 'Interviewed', 'Hired', 'Rejected'),
          allowNull: false,
          defaultValue: 'Submitted',
          comment: 'Current status of the referral',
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

    await queryInterface.addIndex('employee_referrals', ['referrer_id'], {
      name: 'idx_employee_referrals_referrer_id',
    });
    await queryInterface.addIndex('employee_referrals', ['job_opening_id'], {
      name: 'idx_employee_referrals_job_opening_id',
    });
    await queryInterface.addIndex('employee_referrals', ['status'], {
      name: 'idx_employee_referrals_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_referrals');
  },
};
