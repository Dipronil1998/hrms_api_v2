const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'org_branches',
        'email',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'date_of_est',
        {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'locality',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'city',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'state',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'indian_states',
            key: 'state_id',
          },
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'country',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'pincode',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'org_branches',
        'landmark',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    queryInterface.removeColumn('organizations', 'email', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'date_of_est', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'locality', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'city', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'state', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'country', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'pincode', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'landmark', { schema: 'public' });
  },
};
