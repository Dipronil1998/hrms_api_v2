const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_skill_matrix',
      {
        matrix_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the skill matrix entry',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee',
        },
        skill_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the skill',
        },
        proficiency_level: {
          type: Sequelize.ENUM('Beginner', 'Intermediate', 'Advanced', 'Expert'),
          allowNull: false,
          comment: 'Proficiency level of the skill',
        },
        last_used_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date when the skill was last used',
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

    await queryInterface.addIndex('employee_skill_matrix', ['employee_id'], {
      name: 'idx_employee_skill_matrix_employee_id',
    });
    await queryInterface.addIndex('employee_skill_matrix', ['skill_name'], {
      name: 'idx_employee_skill_matrix_skill_name',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_skill_matrix');
  },
};
