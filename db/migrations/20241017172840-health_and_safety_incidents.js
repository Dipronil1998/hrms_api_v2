const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'health_and_safety_incidents',
      {
        incident_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the health and safety incident',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization where the incident occurred',
        },
        incident_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of incident (e.g., Injury, Near Miss, Property Damage)',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Detailed description of the incident',
        },
        date_occurred: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date and time when the incident occurred',
        },
        reported_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who reported the incident',
        },
        status: {
          type: Sequelize.ENUM('Reported', 'Under Investigation', 'Resolved'),
          allowNull: false,
          defaultValue: 'Reported',
          comment: 'Current status of the incident',
        },
        resolution: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of how the incident was resolved',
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

    await queryInterface.addIndex('health_and_safety_incidents', ['org_id'], {
      name: 'idx_health_safety_incidents_org_id',
    });
    await queryInterface.addIndex('health_and_safety_incidents', ['incident_type'], {
      name: 'idx_health_safety_incidents_type',
    });
    await queryInterface.addIndex('health_and_safety_incidents', ['date_occurred'], {
      name: 'idx_health_safety_incidents_date',
    });
    await queryInterface.addIndex('health_and_safety_incidents', ['status'], {
      name: 'idx_health_safety_incidents_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('health_and_safety_incidents');
  },
};
