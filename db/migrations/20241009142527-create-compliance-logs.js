const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'compliance_logs',
      {
        log_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        requirement_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'compliance_requirements',
            key: 'requirement_id',
          },
        },
        action: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        performed_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
        },
        details: {
          type: Sequelize.TEXT,
          allowNull: true,
        },
      },
      {
        tableName: 'compliance_logs',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('compliance_logs');
  },
};
