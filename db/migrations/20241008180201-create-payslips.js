const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'payslips',
      {
        payslip_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        payroll_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'payroll',
            key: 'payroll_id',
          },
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
        },
        gross_salary: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        total_deductions: {
          type: Sequelize.DECIMAL,
          allowNull: false,
        },
        net_salary: {
          type: Sequelize.DECIMAL,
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
        schema: 'public',
      }
    );

    await queryInterface.addIndex('payslips', ['payroll_id', 'employee_id'], {
      name: 'idx_payslips_payroll_id_employee_id',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('payslips');
  },
};
