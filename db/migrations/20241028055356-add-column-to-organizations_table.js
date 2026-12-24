const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'organizations',
        'domain_name',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'tan_no',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'domain_authorization',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'date_of_org',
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
        'organizations',
        'payment_type',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'wages_type',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'address',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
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
        'organizations',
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
        'organizations',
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
        'organizations',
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
        'organizations',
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
        'organizations',
        'landmark',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'logo',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.addColumn(
        'organizations',
        'path',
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
    queryInterface.removeColumn('organizations', 'domain_name', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'tan_no', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'domain_authorization', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'date_of_org', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'payment_type', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'wages_type', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'address', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'locality', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'city', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'state', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'country', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'pincode', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'landmark', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'logo', { schema: 'public' });
    queryInterface.removeColumn('organizations', 'path', { schema: 'public' });
  },
};
