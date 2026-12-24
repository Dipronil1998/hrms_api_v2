const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'ptaxs',
        'state_id',
        {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'ptaxs',
        'tax_cal',
        {
          type: Sequelize.JSONB,
          allowNull: false,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.removeColumn(
        'ptaxs', 
        'min_gross_salary',
        { schema: 'public' }
      ),
      queryInterface.removeColumn(
        'ptaxs', 
        'max_gross_salary',
        { schema: 'public' }
      ),
      queryInterface.removeColumn(
        'ptaxs', 
        'min_tax_amount',
        { schema: 'public' }
      ),
      queryInterface.removeColumn(
        'ptaxs', 
        'max_tax_amount',
        { schema: 'public' }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.removeColumn('ptaxs', 'state_id', { schema: 'public' }),
      queryInterface.removeColumn('ptaxs', 'tax_cal', { schema: 'public' }),
      queryInterface.addColumn(
        'ptaxs',
        'min_gross_salary',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        { schema: 'public' }
      ),
      queryInterface.addColumn(
        'ptaxs',
        'max_gross_salary',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        { schema: 'public' }
      ),
      queryInterface.addColumn(
        'ptaxs',
        'min_tax_amount',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        { schema: 'public' }
      ),
      queryInterface.addColumn(
        'ptaxs',
        'max_tax_amount',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        { schema: 'public' }
      ),
    ]);
  },
};
