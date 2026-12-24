const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable('employee_skills', {
      skill_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      employee_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
      },
      skill_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      proficiency_level: {
        type: Sequelize.ENUM('beginner', 'intermediate', 'advanced', 'expert'),
        allowNull: false,
      },
      years_of_experience: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('now'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('now'),
      },
    });

    await queryInterface.addIndex('employee_skills', ['employee_id'], {
      name: 'idx_employee_skills_employee_id',
    });

    await queryInterface.addIndex('employee_skills', ['skill_name'], {
      name: 'idx_employee_skills_skill_name',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_skills');
  },
};
