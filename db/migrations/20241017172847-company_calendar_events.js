const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'company_calendar_events',
      {
        event_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the calendar event',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this event belongs to',
        },
        event_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the event',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of the event',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Start date and time of the event',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'End date and time of the event',
        },
        location: {
          type: Sequelize.STRING(255),
          allowNull: true,
          comment: 'Location of the event',
        },
        created_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who created the event',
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

    await queryInterface.addIndex('company_calendar_events', ['org_id'], {
      name: 'idx_company_calendar_events_org_id',
    });
    await queryInterface.addIndex('company_calendar_events', ['start_date'], {
      name: 'idx_company_calendar_events_start_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('company_calendar_events');
  },
};
