module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'employment_status') THEN
          CREATE TYPE employment_status AS ENUM ('active', 'inactive', 'on_leave', 'terminated');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'gender') THEN
          CREATE TYPE gender AS ENUM ('male', 'female', 'other');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'marital_status') THEN
          CREATE TYPE marital_status AS ENUM ('single', 'married', 'divorced', 'widowed');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'leave_status') THEN
          CREATE TYPE leave_status AS ENUM ('pending', 'approved', 'rejected', 'cancelled');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'payroll_status') THEN
          CREATE TYPE payroll_status AS ENUM ('draft', 'processed', 'approved', 'paid');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'expense_status') THEN
          CREATE TYPE expense_status AS ENUM ('submitted', 'approved', 'rejected', 'reimbursed');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'interview_status') THEN
          CREATE TYPE interview_status AS ENUM ('scheduled', 'completed', 'cancelled');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'asset_status') THEN
          CREATE TYPE asset_status AS ENUM ('available', 'assigned', 'maintenance', 'retired');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'performance_review_status') THEN
          CREATE TYPE performance_review_status AS ENUM ('initiated', 'in_progress', 'completed');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'goal_status') THEN
          CREATE TYPE goal_status AS ENUM ('not_started', 'in_progress', 'completed', 'cancelled');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'compliance_status') THEN
          CREATE TYPE compliance_status AS ENUM ('compliant', 'non_compliant', 'in_progress', 'not_applicable');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'document_status') THEN
          CREATE TYPE document_status AS ENUM ('active', 'expired', 'pending_verification', 'verified');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'skill_proficiency_level') THEN
          CREATE TYPE skill_proficiency_level AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'job_application_status') THEN
          CREATE TYPE job_application_status AS ENUM ('received', 'under_review', 'shortlisted', 'interviewed', 'offered', 'hired', 'rejected');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'training_status') THEN
          CREATE TYPE training_status AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'benefit_status') THEN
          CREATE TYPE benefit_status AS ENUM ('active', 'inactive', 'pending');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'salary_component_type') THEN
          CREATE TYPE salary_component_type AS ENUM ('earning', 'deduction');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'time_entry_status') THEN
          CREATE TYPE time_entry_status AS ENUM ('submitted', 'approved', 'rejected');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'project_status') THEN
          CREATE TYPE project_status AS ENUM ('not_started', 'in_progress', 'on_hold', 'completed', 'cancelled');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'department_type') THEN
          CREATE TYPE department_type AS ENUM ('core', 'support', 'project');
        END IF;
      END $$;
    `);
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS employment_status;
      DROP TYPE IF EXISTS gender;
      DROP TYPE IF EXISTS marital_status;
      DROP TYPE IF EXISTS leave_status;
      DROP TYPE IF EXISTS payroll_status;
      DROP TYPE IF EXISTS expense_status;
      DROP TYPE IF EXISTS interview_status;
      DROP TYPE IF EXISTS asset_status;
      DROP TYPE IF EXISTS performance_review_status;
      DROP TYPE IF EXISTS goal_status;
      DROP TYPE IF EXISTS compliance_status;
      DROP TYPE IF EXISTS document_status;
      DROP TYPE IF EXISTS skill_proficiency_level;
      DROP TYPE IF EXISTS job_application_status;
      DROP TYPE IF EXISTS training_status;
      DROP TYPE IF EXISTS benefit_status;
      DROP TYPE IF EXISTS salary_component_type;
      DROP TYPE IF EXISTS time_entry_status;
      DROP TYPE IF EXISTS project_status;
      DROP TYPE IF EXISTS department_type;
    `);
  },
};
