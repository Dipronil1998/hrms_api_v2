const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'org_benefit',
      {
        benefit_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the organization benefit',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL',
        },
        bonus_status: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if bonus is applicable (Yes / No)',
        },
        ex_gratia: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if ex gratia is applicable (Yes / No)',
        },
        incentive_application: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if incentive application is applicable (Yes / No)',
        },
        ot_application: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if OT application is applicable (Yes / No)',
        },
        labour_welfare_fund: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if Labour Welfare Fund is applicable (Yes / No)',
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
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('org_benefit');
  },
};
