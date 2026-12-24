const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'asset_assignments',
      {
        assignment_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the asset assignment',
        },
        asset_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'assets',
            key: 'asset_id',
          },
          comment: 'References the assigned asset',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee to whom the asset is assigned',
        },
        assigned_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
          comment: 'Date when the asset was assigned',
        },
        return_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
          comment: 'Date when the asset was returned (if applicable)',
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

    await queryInterface.addIndex('asset_assignments', ['asset_id'], {
      name: 'asset_assignments_asset_id_idx',
    });

    await queryInterface.addIndex('asset_assignments', ['employee_id'], {
      name: 'asset_assignments_employee_id_idx',
    });

    await queryInterface.addIndex('asset_assignments', ['assigned_date'], {
      name: 'asset_assignments_assigned_date_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('asset_assignments');
  },
};
