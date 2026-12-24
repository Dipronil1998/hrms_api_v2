const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employees',
      {
        employee_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        employee_code: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        full_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        first_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        last_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        phone: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        alternative_phone: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        email: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        employment_type: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        employment_status: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        provision_period_days: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        contract_start: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        contract_end: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        contract_amount: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
        },
        branch_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'org_branches',
            key: 'branch_id',
          },
        },
        department_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'departments',
            key: 'department_id',
          },
        },
        designation_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'designations',
            key: 'designation_id',
          },
        },
        date_of_birth: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        gender: {
          type: Sequelize.ENUM('male', 'female', 'other'),
          allowNull: true,
        },
        blood_group: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        marital_status: {
          type: Sequelize.ENUM('single', 'married', 'divorced', 'widowed'),
          allowNull: true,
        },
        join_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        exit_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        status: {
          type: Sequelize.ENUM('active', 'inactive', 'onboarding', 'terminated'),
          allowNull: false,
        },
        is_new_hire: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          default: false,
        },
        search_vector: {
          type: 'TSVECTOR',
          allowNull: true,
        },
        guardian_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        guardian_relationship: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        is_same_permanent: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
        },

        permanent_address: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        permanent_city: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        permanent_state: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        permanent_country: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        permanent_pincode: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        permanent_location: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        permanent_landmark: {
          type: Sequelize.STRING,
          allowNull: false,
        },

        present_address: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        present_city: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        present_state: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        present_country: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        present_pincode: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        present_location: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        present_landmark: {
          type: Sequelize.STRING,
          allowNull: false,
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

    await queryInterface.addIndex('employees', ['org_id'], {
      name: 'idx_employees_org_id',
    });

    await queryInterface.addIndex('employees', ['search_vector'], {
      name: 'idx_employees_search',
      using: 'gin',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employees');
  },
};
