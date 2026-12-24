const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'shifts',
      {
        shift_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the shift',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this shift belongs to',
        },
        shift_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the shift',
        },
        start_time: {
          type: Sequelize.TIME,
          allowNull: false,
          comment: 'Start time of the shift',
        },
        end_time: {
          type: Sequelize.TIME,
          allowNull: false,
          comment: 'End time of the shift',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of the shift',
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

    await queryInterface.addIndex('shifts', ['org_id'], {
      name: 'shifts_org_id_idx',
    });

    await queryInterface.addIndex('shifts', ['shift_name'], {
      name: 'shifts_name_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('shifts');
  },
};
