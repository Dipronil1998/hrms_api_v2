const { Sequelize } = require('sequelize');

module.exports = {
  up: async (queryInterface) => {
    await Promise.all([
      queryInterface.addColumn(
        'employee_family',
        'bank_name',
        {
          type: Sequelize.STRING,
          allowNull: true,
        }
      ),
      queryInterface.addColumn(
        'employee_family',
        'account_number',
        {
          type: Sequelize.STRING,
          allowNull: true,
        }
      ),
      queryInterface.addColumn(
        'employee_family',
        'ifcs',
        {
          type: Sequelize.STRING,
          allowNull: true,
        }
      ),
    ]);
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('employee_family', 'bank_name'),
      queryInterface.removeColumn('employee_family', 'account_number'),
      queryInterface.removeColumn('employee_family', 'ifcs'),
    ]);
  },
};
