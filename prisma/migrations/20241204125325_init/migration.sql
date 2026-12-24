-- CreateEnum
CREATE TYPE "asset_status" AS ENUM ('available', 'assigned', 'maintenance', 'retired');

-- CreateEnum
CREATE TYPE "benefit_status" AS ENUM ('active', 'inactive', 'pending');

-- CreateEnum
CREATE TYPE "compliance_status" AS ENUM ('compliant', 'non_compliant', 'in_progress', 'not_applicable');

-- CreateEnum
CREATE TYPE "department_type" AS ENUM ('core', 'support', 'project');

-- CreateEnum
CREATE TYPE "document_status" AS ENUM ('active', 'expired', 'pending_verification', 'verified');

-- CreateEnum
CREATE TYPE "employment_status" AS ENUM ('active', 'inactive', 'on_leave', 'terminated');

-- CreateEnum
CREATE TYPE "enum_agent_invoices_status" AS ENUM ('draft', 'sent', 'paid', 'overdue');

-- CreateEnum
CREATE TYPE "enum_allowances_allowance_type" AS ENUM ('percentage', 'fixed');

-- CreateEnum
CREATE TYPE "enum_assets_status" AS ENUM ('available', 'assigned', 'maintenance', 'retired');

-- CreateEnum
CREATE TYPE "enum_attendance_status" AS ENUM ('present', 'absent', 'half_day', 'on_leave');

-- CreateEnum
CREATE TYPE "enum_audit_logs_action" AS ENUM ('INSERT', 'UPDATE', 'DELETE');

-- CreateEnum
CREATE TYPE "enum_benefits_plans_status" AS ENUM ('active', 'inactive');

-- CreateEnum
CREATE TYPE "enum_compliance_settings_compliance_type" AS ENUM ('EPF', 'ESI', 'PT', 'LWF', 'TDS');

-- CreateEnum
CREATE TYPE "enum_custom_fields_entity_type" AS ENUM ('employee', 'organization', 'payroll');

-- CreateEnum
CREATE TYPE "enum_custom_fields_field_type" AS ENUM ('text', 'number', 'date', 'dropdown', 'checkbox');

-- CreateEnum
CREATE TYPE "enum_employee_benefits_enrollment_status" AS ENUM ('Active', 'Inactive', 'Pending');

-- CreateEnum
CREATE TYPE "enum_employee_compliance_compliance_type" AS ENUM ('EPF', 'ESI', 'PT', 'LWF', 'TDS');

-- CreateEnum
CREATE TYPE "enum_employee_contacts_address_type" AS ENUM ('present', 'permanent');

-- CreateEnum
CREATE TYPE "enum_employee_handbook_status" AS ENUM ('Pending', 'In Progress', 'Completed');

-- CreateEnum
CREATE TYPE "enum_employee_notifications_notification_type" AS ENUM ('Leave Approval', 'Performance Review Due', 'Payslip Generated', 'New Job Application', 'Training Reminder');

-- CreateEnum
CREATE TYPE "enum_employee_referrals_status" AS ENUM ('Submitted', 'Under Review', 'Interviewed', 'Hired', 'Rejected');

-- CreateEnum
CREATE TYPE "enum_employee_skill_matrix_proficiency_level" AS ENUM ('Beginner', 'Intermediate', 'Advanced', 'Expert');

-- CreateEnum
CREATE TYPE "enum_employee_skills_proficiency_level" AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');

-- CreateEnum
CREATE TYPE "enum_employee_trainings_status" AS ENUM ('enrolled', 'completed', 'dropped', 'in_progress');

-- CreateEnum
CREATE TYPE "enum_employees_gender" AS ENUM ('male', 'female', 'other');

-- CreateEnum
CREATE TYPE "enum_employees_marital_status" AS ENUM ('single', 'married', 'divorced', 'widowed');

-- CreateEnum
CREATE TYPE "enum_employees_status" AS ENUM ('active', 'inactive', 'onboarding', 'terminated');

-- CreateEnum
CREATE TYPE "enum_expense_claims_status" AS ENUM ('pending', 'approved', 'rejected', 'paid', 'reimbursed');

-- CreateEnum
CREATE TYPE "enum_external_contractors_status" AS ENUM ('Active', 'Inactive', 'Pending Renewal');

-- CreateEnum
CREATE TYPE "enum_general_reimbursement_status" AS ENUM ('pending', 'approved', 'rejected', 'completed');

-- CreateEnum
CREATE TYPE "enum_grievances_status" AS ENUM ('Submitted', 'Under Review', 'Resolved', 'Closed');

-- CreateEnum
CREATE TYPE "enum_health_and_safety_incidents_status" AS ENUM ('Reported', 'Under Investigation', 'Resolved');

-- CreateEnum
CREATE TYPE "enum_interviews_interview_type" AS ENUM ('phone', 'onsite', 'virtual');

-- CreateEnum
CREATE TYPE "enum_interviews_status" AS ENUM ('scheduled', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "enum_job_applications_status" AS ENUM ('applied', 'reviewed', 'interview', 'offered', 'rejected');

-- CreateEnum
CREATE TYPE "enum_job_postings_status" AS ENUM ('open', 'closed');

-- CreateEnum
CREATE TYPE "enum_leave_requests_status" AS ENUM ('pending', 'approved', 'rejected', 'cancelled');

-- CreateEnum
CREATE TYPE "enum_onboarding_checklists_status" AS ENUM ('Pending', 'In Progress', 'Completed');

-- CreateEnum
CREATE TYPE "enum_org_subscriptions_status" AS ENUM ('active', 'inactive', 'pending');

-- CreateEnum
CREATE TYPE "enum_payroll_status" AS ENUM ('draft', 'processed', 'approved', 'paid');

-- CreateEnum
CREATE TYPE "enum_performance_reports_status" AS ENUM ('pending', 'completed');

-- CreateEnum
CREATE TYPE "enum_projects_status" AS ENUM ('Planning', 'In Progress', 'Completed', 'On Hold');

-- CreateEnum
CREATE TYPE "enum_recruitment_pipeline_status" AS ENUM ('completed', 'in_progress');

-- CreateEnum
CREATE TYPE "enum_reimbursement_status" AS ENUM ('pending', 'approved', 'rejected', 'completed');

-- CreateEnum
CREATE TYPE "enum_report_schedules_schedule_type" AS ENUM ('Daily', 'Weekly', 'Monthly', 'Quarterly');

-- CreateEnum
CREATE TYPE "enum_roles_role_for" AS ENUM ('admin', 'agent', 'organization_admin', 'single');

-- CreateEnum
CREATE TYPE "enum_salary_components_component_type" AS ENUM ('earning', 'deduction');

-- CreateEnum
CREATE TYPE "enum_trainings_status" AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "enum_travel_reimbursement_status" AS ENUM ('pending', 'approved', 'rejected', 'completed');

-- CreateEnum
CREATE TYPE "enum_users_user_type" AS ENUM ('admin', 'agent', 'organization_admin', 'employee', 'single');

-- CreateEnum
CREATE TYPE "expense_status" AS ENUM ('submitted', 'approved', 'rejected', 'reimbursed');

-- CreateEnum
CREATE TYPE "gender" AS ENUM ('male', 'female', 'other');

-- CreateEnum
CREATE TYPE "goal_status" AS ENUM ('not_started', 'in_progress', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "interview_status" AS ENUM ('scheduled', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "job_application_status" AS ENUM ('received', 'under_review', 'shortlisted', 'interviewed', 'offered', 'hired', 'rejected');

-- CreateEnum
CREATE TYPE "leave_status" AS ENUM ('pending', 'approved', 'rejected', 'cancelled');

-- CreateEnum
CREATE TYPE "marital_status" AS ENUM ('single', 'married', 'divorced', 'widowed');

-- CreateEnum
CREATE TYPE "payroll_status" AS ENUM ('draft', 'processed', 'approved', 'paid');

-- CreateEnum
CREATE TYPE "performance_review_status" AS ENUM ('initiated', 'in_progress', 'completed');

-- CreateEnum
CREATE TYPE "project_status" AS ENUM ('not_started', 'in_progress', 'on_hold', 'completed', 'cancelled');

-- CreateEnum
CREATE TYPE "salary_component_type" AS ENUM ('earning', 'deduction');

-- CreateEnum
CREATE TYPE "skill_proficiency_level" AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');

-- CreateEnum
CREATE TYPE "time_entry_status" AS ENUM ('submitted', 'approved', 'rejected');

-- CreateEnum
CREATE TYPE "training_status" AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');

-- CreateTable
CREATE TABLE "SequelizeMeta" (
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "SequelizeMeta_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "agent_branding" (
    "branding_id" SERIAL NOT NULL,
    "agent_id" INTEGER,
    "company_name" VARCHAR(255) NOT NULL,
    "logo_url" VARCHAR(255),
    "primary_color" VARCHAR(7),
    "secondary_color" VARCHAR(7),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_branding_pkey" PRIMARY KEY ("branding_id")
);

-- CreateTable
CREATE TABLE "agent_invoices" (
    "invoice_id" SERIAL NOT NULL,
    "agent_id" INTEGER,
    "org_id" INTEGER,
    "invoice_number" VARCHAR(255) NOT NULL,
    "invoice_date" DATE NOT NULL,
    "due_date" DATE NOT NULL,
    "total_amount" DECIMAL NOT NULL,
    "status" "enum_agent_invoices_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_invoices_pkey" PRIMARY KEY ("invoice_id")
);

-- CreateTable
CREATE TABLE "agent_organizations" (
    "agent_id" INTEGER NOT NULL,
    "org_id" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_organizations_pkey" PRIMARY KEY ("agent_id","org_id")
);

-- CreateTable
CREATE TABLE "agents" (
    "agent_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "company_name" VARCHAR(255),
    "markup_percentage" DECIMAL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agents_pkey" PRIMARY KEY ("agent_id")
);

-- CreateTable
CREATE TABLE "allowance_masters" (
    "allowance_master_id" SERIAL NOT NULL,
    "allowance_master_name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "allowance_masters_pkey" PRIMARY KEY ("allowance_master_id")
);

-- CreateTable
CREATE TABLE "allowances" (
    "allowance_id" SERIAL NOT NULL,
    "allowance_name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "org_id" INTEGER,
    "allowance_type" "enum_allowances_allowance_type" NOT NULL DEFAULT 'percentage',
    "allowance_value" INTEGER NOT NULL DEFAULT 0,
    "no_work_no_pay" BOOLEAN NOT NULL DEFAULT true,
    "is_esi_wages" BOOLEAN NOT NULL DEFAULT true,
    "is_epf_wages" BOOLEAN NOT NULL DEFAULT true,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "allowances_pkey" PRIMARY KEY ("allowance_id")
);

-- CreateTable
CREATE TABLE "announcements" (
    "announcement_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "content" TEXT NOT NULL,
    "publish_date" TIMESTAMPTZ(6) NOT NULL,
    "expiry_date" TIMESTAMPTZ(6),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "announcements_pkey" PRIMARY KEY ("announcement_id")
);

-- CreateTable
CREATE TABLE "api_endpoints" (
    "endpoint_id" SERIAL NOT NULL,
    "path" VARCHAR(255) NOT NULL,
    "method" VARCHAR(10) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "api_endpoints_pkey" PRIMARY KEY ("endpoint_id")
);

-- CreateTable
CREATE TABLE "asset_assignments" (
    "assignment_id" SERIAL NOT NULL,
    "asset_id" INTEGER,
    "employee_id" INTEGER,
    "assigned_date" DATE NOT NULL,
    "return_date" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asset_assignments_pkey" PRIMARY KEY ("assignment_id")
);

-- CreateTable
CREATE TABLE "asset_categories" (
    "category_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "category_name" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asset_categories_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "assets" (
    "asset_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "category_id" INTEGER,
    "current_holder" INTEGER,
    "asset_name" VARCHAR(255) NOT NULL,
    "asset_code" VARCHAR(255),
    "purchase_date" DATE,
    "purchase_cost" DECIMAL,
    "current_value" DECIMAL,
    "status" "enum_assets_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("asset_id")
);

-- CreateTable
CREATE TABLE "attendance" (
    "attendance_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "date" DATE NOT NULL,
    "check_in" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "check_out" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "status" "enum_attendance_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "attendance_pkey" PRIMARY KEY ("attendance_id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "log_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "table_name" VARCHAR(255) NOT NULL,
    "entity_type" VARCHAR(255) NOT NULL,
    "changes" JSONB NOT NULL,
    "record_id" INTEGER NOT NULL,
    "action" "enum_audit_logs_action" NOT NULL,
    "old_data" JSONB,
    "new_data" JSONB,
    "ip_address" INET,
    "user_agent" TEXT,
    "timestamp" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "bank_holidays" (
    "holiday_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "holiday_date" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "holiday_name" VARCHAR(255) NOT NULL,
    "holiday_type" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bank_holidays_pkey" PRIMARY KEY ("holiday_id")
);

-- CreateTable
CREATE TABLE "benefits_plans" (
    "plan_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "plan_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "provider" VARCHAR(255),
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6),
    "benefit_type" VARCHAR(255),
    "status" "enum_benefits_plans_status" DEFAULT 'active',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "benefits_plans_pkey" PRIMARY KEY ("plan_id")
);

-- CreateTable
CREATE TABLE "company_calendar_events" (
    "event_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "event_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6) NOT NULL,
    "location" VARCHAR(255),
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "company_calendar_events_pkey" PRIMARY KEY ("event_id")
);

-- CreateTable
CREATE TABLE "company_policies" (
    "policy_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "policy_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "effective_date" TIMESTAMPTZ(6) NOT NULL,
    "last_updated" TIMESTAMPTZ(6) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "company_policies_pkey" PRIMARY KEY ("policy_id")
);

-- CreateTable
CREATE TABLE "compliance_logs" (
    "log_id" SERIAL NOT NULL,
    "requirement_id" INTEGER NOT NULL,
    "action" VARCHAR(255) NOT NULL,
    "performed_by" INTEGER NOT NULL,
    "details" TEXT,

    CONSTRAINT "compliance_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "compliance_requirements" (
    "requirement_id" SERIAL NOT NULL,
    "description" TEXT,
    "due_date" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "status" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "compliance_requirements_pkey" PRIMARY KEY ("requirement_id")
);

-- CreateTable
CREATE TABLE "compliance_settings" (
    "setting_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "compliance_type" "enum_compliance_settings_compliance_type" NOT NULL,
    "is_applicable" BOOLEAN DEFAULT false,
    "registration_number" VARCHAR(255),
    "effective_from" DATE,
    "additional_info" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "compliance_settings_pkey" PRIMARY KEY ("setting_id")
);

-- CreateTable
CREATE TABLE "complience" (
    "complience_id" SERIAL NOT NULL,
    "nic_code" VARCHAR(255) NOT NULL,
    "lic_code" VARCHAR(255) NOT NULL,
    "org_id" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "complience_pkey" PRIMARY KEY ("complience_id")
);

-- CreateTable
CREATE TABLE "custom_field_values" (
    "value_id" SERIAL NOT NULL,
    "field_id" INTEGER,
    "entity_id" INTEGER NOT NULL,
    "field_value" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "custom_field_values_pkey" PRIMARY KEY ("value_id")
);

-- CreateTable
CREATE TABLE "custom_fields" (
    "field_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "field_name" VARCHAR(255) NOT NULL,
    "field_type" "enum_custom_fields_field_type" NOT NULL,
    "entity_type" "enum_custom_fields_entity_type" NOT NULL,
    "is_required" BOOLEAN DEFAULT false,
    "field_config" JSONB,
    "is_visible" BOOLEAN DEFAULT false,
    "display_order" INTEGER,
    "is_default" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "custom_fields_pkey" PRIMARY KEY ("field_id")
);

-- CreateTable
CREATE TABLE "custom_report_templates" (
    "template_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "report_type" VARCHAR(255) NOT NULL,
    "columns" JSONB NOT NULL,
    "filters" JSONB,
    "sort_order" JSONB,
    "grouping" JSONB,
    "chart_config" JSONB,
    "created_by" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "custom_report_templates_pkey" PRIMARY KEY ("template_id")
);

-- CreateTable
CREATE TABLE "custom_view_templates" (
    "template_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "entity_type" VARCHAR(255) NOT NULL,
    "config_data" JSONB NOT NULL,
    "filters" JSONB,
    "sort_order" JSONB,
    "is_default" BOOLEAN DEFAULT false,
    "created_by" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "custom_view_templates_pkey" PRIMARY KEY ("template_id")
);

-- CreateTable
CREATE TABLE "dashboard_widgets" (
    "widget_id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "component" VARCHAR(255) NOT NULL,
    "default_size" VARCHAR(255) NOT NULL,
    "default_position" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dashboard_widgets_pkey" PRIMARY KEY ("widget_id")
);

-- CreateTable
CREATE TABLE "days" (
    "day_id" SERIAL NOT NULL,
    "day_name" VARCHAR(255) NOT NULL,
    "day_short_name" CHAR(3) NOT NULL,
    "is_weekday" BOOLEAN NOT NULL,

    CONSTRAINT "days_pkey" PRIMARY KEY ("day_id")
);

-- CreateTable
CREATE TABLE "departments" (
    "dept_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "dept_name" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" BOOLEAN DEFAULT false,

    CONSTRAINT "departments_pkey" PRIMARY KEY ("dept_id")
);

-- CreateTable
CREATE TABLE "designations" (
    "designation_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "designation_name" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" BOOLEAN DEFAULT false,
    "dept_id" INTEGER,

    CONSTRAINT "designations_pkey" PRIMARY KEY ("designation_id")
);

-- CreateTable
CREATE TABLE "document_logs" (
    "log_id" SERIAL NOT NULL,
    "document_id" INTEGER NOT NULL,
    "performed_by" INTEGER NOT NULL,
    "log_message" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "log_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "document_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "document_types" (
    "type_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "type_name" VARCHAR(255) NOT NULL,
    "is_mandatory" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "document_types_pkey" PRIMARY KEY ("type_id")
);

-- CreateTable
CREATE TABLE "documents" (
    "document_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "employee_id" INTEGER,
    "type_id" INTEGER,
    "document_name" VARCHAR(255) NOT NULL,
    "file_path" VARCHAR(255) NOT NULL,
    "upload_date" DATE NOT NULL,
    "expiry_date" DATE,
    "is_verified" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "documents_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "employee_benefits_enrollment" (
    "enrollment_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "plan_id" INTEGER NOT NULL,
    "enrollment_date" TIMESTAMPTZ(6) NOT NULL,
    "status" "enum_employee_benefits_enrollment_status" NOT NULL DEFAULT 'Pending',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_benefits_enrollment_pkey" PRIMARY KEY ("enrollment_id")
);

-- CreateTable
CREATE TABLE "employee_certifications" (
    "certification_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "certification_name" VARCHAR(255) NOT NULL,
    "issuing_organization" VARCHAR(255) NOT NULL,
    "issue_date" TIMESTAMPTZ(6) NOT NULL,
    "expiry_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_certifications_pkey" PRIMARY KEY ("certification_id")
);

-- CreateTable
CREATE TABLE "employee_compliance" (
    "compliance_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "requirement_id" INTEGER,
    "compliance_type" "enum_employee_compliance_compliance_type" NOT NULL,
    "identifier" VARCHAR(255),
    "description" TEXT,
    "due_date" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "status" VARCHAR(255),
    "additional_info" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_compliance_pkey" PRIMARY KEY ("compliance_id")
);

-- CreateTable
CREATE TABLE "employee_contacts" (
    "contact_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "address_type" "enum_employee_contacts_address_type",
    "address_line1" VARCHAR(255),
    "address_line2" VARCHAR(255),
    "city" VARCHAR(255),
    "state" VARCHAR(255),
    "country" VARCHAR(255),
    "pincode" VARCHAR(255),
    "phone" VARCHAR(255),
    "email" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_contacts_pkey" PRIMARY KEY ("contact_id")
);

-- CreateTable
CREATE TABLE "employee_documents" (
    "document_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "document_type_id" INTEGER NOT NULL,
    "document_type" VARCHAR(255),
    "document_url" VARCHAR(255) NOT NULL,
    "uploaded_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "document_name" VARCHAR(255) NOT NULL,
    "expiry_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_documents_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "employee_engagement_surveys" (
    "survey_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "survey_date" TIMESTAMPTZ(6) NOT NULL,
    "question" TEXT NOT NULL,
    "response" INTEGER NOT NULL,
    "comments" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_engagement_surveys_pkey" PRIMARY KEY ("survey_id")
);

-- CreateTable
CREATE TABLE "employee_family" (
    "family_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "name" VARCHAR(255) NOT NULL,
    "relationship" VARCHAR(255) NOT NULL,
    "date_of_birth" DATE,
    "is_depend_on_family" BOOLEAN,
    "contact_no" VARCHAR(255),
    "address" VARCHAR(255),
    "employee_family_file" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_family_pkey" PRIMARY KEY ("family_id")
);

-- CreateTable
CREATE TABLE "employee_nominee" (
    "nominee_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "name" VARCHAR(255),
    "relationship" VARCHAR(255),
    "date_of_birth" DATE,
    "contact_no" VARCHAR(255),
    "percentage_of_benefit" INTEGER,
    "address" VARCHAR(255),
    "employee_nominee_file" VARCHAR(255),
    "bank_name" VARCHAR(255),
    "account_number" VARCHAR(255),
    "ifcs" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_nominee_pkey" PRIMARY KEY ("nominee_id")
);

-- CreateTable
CREATE TABLE "employee_goals" (
    "goal_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "title" VARCHAR(255),
    "description" TEXT,
    "start_date" DATE,
    "end_date" DATE,
    "status" VARCHAR(255),
    "weight" DECIMAL(3,2),
    "achieved_percentage" DECIMAL(5,2),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_goals_pkey" PRIMARY KEY ("goal_id")
);

-- CreateTable
CREATE TABLE "employee_handbook" (
    "handbook_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "org_id" INTEGER,
    "updated_by" INTEGER,
    "task" VARCHAR(255),
    "section_name" VARCHAR(255),
    "content" TEXT,
    "is_active" BOOLEAN,
    "section_order" INTEGER,
    "status" "enum_employee_handbook_status",
    "due_date" TIMESTAMPTZ(6),
    "completed_date" TIMESTAMPTZ(6),
    "last_updated" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_handbook_pkey" PRIMARY KEY ("handbook_id")
);

-- CreateTable
CREATE TABLE "employee_notifications" (
    "notification_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "notification_type" "enum_employee_notifications_notification_type",
    "message" TEXT NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_notifications_pkey" PRIMARY KEY ("notification_id")
);

-- CreateTable
CREATE TABLE "employee_positions" (
    "position_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "dept_id" INTEGER,
    "designation_id" INTEGER,
    "salary_grade" VARCHAR(255) NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "position_title" VARCHAR(255) NOT NULL,

    CONSTRAINT "employee_positions_pkey" PRIMARY KEY ("position_id")
);

-- CreateTable
CREATE TABLE "employee_project_assignments" (
    "assignment_id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "role" VARCHAR(255) NOT NULL,
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_project_assignments_pkey" PRIMARY KEY ("assignment_id")
);

-- CreateTable
CREATE TABLE "employee_recognitions" (
    "recognition_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "recognition_type" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "date_awarded" TIMESTAMPTZ(6) NOT NULL,
    "awarded_by" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_recognitions_pkey" PRIMARY KEY ("recognition_id")
);

-- CreateTable
CREATE TABLE "employee_referrals" (
    "referral_id" SERIAL NOT NULL,
    "referrer_id" INTEGER NOT NULL,
    "referred_name" VARCHAR(255) NOT NULL,
    "referred_email" VARCHAR(255) NOT NULL,
    "referred_phone" VARCHAR(255),
    "job_opening_id" INTEGER NOT NULL,
    "status" "enum_employee_referrals_status" NOT NULL DEFAULT 'Submitted',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_referrals_pkey" PRIMARY KEY ("referral_id")
);

-- CreateTable
CREATE TABLE "employee_salary_structure" (
    "structure_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "component_id" INTEGER,
    "amount" DECIMAL NOT NULL,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_salary_structure_pkey" PRIMARY KEY ("structure_id")
);

-- CreateTable
CREATE TABLE "employee_self_service_configs" (
    "config_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "config_name" VARCHAR(255) NOT NULL,
    "is_enabled" BOOLEAN NOT NULL DEFAULT true,
    "requires_approval" BOOLEAN NOT NULL DEFAULT false,
    "approver_role" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_self_service_configs_pkey" PRIMARY KEY ("config_id")
);

-- CreateTable
CREATE TABLE "employee_shifts" (
    "employee_shift_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "shift_id" INTEGER,
    "start_date" DATE NOT NULL,
    "end_date" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_shifts_pkey" PRIMARY KEY ("employee_shift_id")
);

-- CreateTable
CREATE TABLE "employee_skill_matrix" (
    "matrix_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "skill_name" VARCHAR(255) NOT NULL,
    "proficiency_level" "enum_employee_skill_matrix_proficiency_level" NOT NULL,
    "last_used_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_skill_matrix_pkey" PRIMARY KEY ("matrix_id")
);

-- CreateTable
CREATE TABLE "employee_skills" (
    "skill_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "skill_name" VARCHAR(255) NOT NULL,
    "proficiency_level" "enum_employee_skills_proficiency_level" NOT NULL,
    "years_of_experience" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_skills_pkey" PRIMARY KEY ("skill_id")
);

-- CreateTable
CREATE TABLE "employee_trainings" (
    "id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "training_id" INTEGER NOT NULL,
    "status" "enum_employee_trainings_status" NOT NULL DEFAULT 'enrolled',
    "completion_date" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "score" DECIMAL(5,2),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employee_trainings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employees" (
    "employee_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "org_id" INTEGER,
    "branch_id" INTEGER,
    "department_id" INTEGER,
    "designation_id" INTEGER,
    "employee_code" VARCHAR(255),
    "first_name" VARCHAR(255),
    "last_name" VARCHAR(255),
    "date_of_birth" DATE,
    "gender" "enum_employees_gender",
    "blood_group" VARCHAR(255),
    "marital_status" "enum_employees_marital_status",
    "join_date" DATE,
    "exit_date" DATE,
    "status" "enum_employees_status",
    "is_new_hire" BOOLEAN,
    "search_vector" tsvector,
    "full_name" VARCHAR(255),
    "phone" VARCHAR(255),
    "alternative_phone" VARCHAR(255),
    "email" VARCHAR(255),
    "employment_type" VARCHAR(255),
    "employment_status" VARCHAR(255),
    "provision_period_days" VARCHAR(255),
    "contract_start" DATE,
    "contract_end" DATE,
    "contract_amount" DECIMAL(10,2),
    "guardian_name" VARCHAR(255),
    "guardian_relationship" VARCHAR(255),
    "is_same_permanent" BOOLEAN DEFAULT false,
    "permanent_address" VARCHAR(255),
    "permanent_city" VARCHAR(255),
    "permanent_state" INTEGER,
    "permanent_country" VARCHAR(255),
    "permanent_pincode" VARCHAR(255),
    "permanent_location" VARCHAR(255),
    "permanent_landmark" VARCHAR(255),
    "present_address" VARCHAR(255),
    "present_city" VARCHAR(255),
    "present_state" INTEGER,
    "present_country" VARCHAR(255),
    "present_pincode" VARCHAR(255),
    "present_location" VARCHAR(255),
    "present_landmark" VARCHAR(255),
    "employee_image" TEXT,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "employees_pkey" PRIMARY KEY ("employee_id")
);

-- CreateTable
CREATE TABLE "epf_masters" (
    "epf_master_id" SERIAL NOT NULL,
    "epf_master_name" VARCHAR(255),
    "epf_master_status" BOOLEAN,
    "parent_id" INTEGER,

    CONSTRAINT "epf_masters_pkey" PRIMARY KEY ("epf_master_id")
);

-- CreateTable
CREATE TABLE "epf_organizations" (
    "epf_organization_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "epf_organization_number" VARCHAR(255),
    "epf_organization_status" VARCHAR(255),
    "epf_organization_coverage_date" TIMESTAMPTZ(6),
    "epf_organization_employee_contribution" VARCHAR(255),
    "epf_organization_employer_contribution" VARCHAR(255),
    "epf_organization_office" VARCHAR(255),
    "epf_organization_address" VARCHAR(255),
    "epf_organization_city" VARCHAR(255),
    "epf_organization_state" INTEGER,
    "epf_organization_country" TEXT,
    "epf_organization_pin_code" VARCHAR(255),
    "epf_organization_location" VARCHAR(255),
    "epf_organization_master" JSON,
    "epf_organization_is_disabled" BOOLEAN,

    CONSTRAINT "epf_organizations_pkey" PRIMARY KEY ("epf_organization_id")
);

-- CreateTable
CREATE TABLE "exit_interviews" (
    "interview_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "exit_date" TIMESTAMPTZ(6) NOT NULL,
    "reason_for_leaving" VARCHAR(255) NOT NULL,
    "interviewer_id" INTEGER NOT NULL,
    "feedback" TEXT,
    "recommendations" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "exit_interviews_pkey" PRIMARY KEY ("interview_id")
);

-- CreateTable
CREATE TABLE "expense_claim_details" (
    "detail_id" SERIAL NOT NULL,
    "claim_id" INTEGER,
    "expense_type" VARCHAR(255) NOT NULL,
    "amount" DECIMAL NOT NULL,
    "expense_date" DATE NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "expense_claim_details_pkey" PRIMARY KEY ("detail_id")
);

-- CreateTable
CREATE TABLE "expense_claims" (
    "claim_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "travel_request_id" INTEGER,
    "claim_date" DATE NOT NULL,
    "total_amount" DECIMAL NOT NULL,
    "approved_amount" DECIMAL NOT NULL,
    "status" "enum_expense_claims_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "expense_claims_pkey" PRIMARY KEY ("claim_id")
);

-- CreateTable
CREATE TABLE "external_contractors" (
    "contractor_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "contractor_name" VARCHAR(255) NOT NULL,
    "contact_person" VARCHAR(255),
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(255),
    "service_provided" VARCHAR(255) NOT NULL,
    "contract_start_date" TIMESTAMPTZ(6) NOT NULL,
    "contract_end_date" TIMESTAMPTZ(6),
    "status" "enum_external_contractors_status" NOT NULL DEFAULT 'Active',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "external_contractors_pkey" PRIMARY KEY ("contractor_id")
);

-- CreateTable
CREATE TABLE "financial_years" (
    "fy_id" SERIAL NOT NULL,
    "fy_start_date" DATE NOT NULL,
    "fy_end_date" DATE NOT NULL,
    "fy_code" VARCHAR(7) NOT NULL,

    CONSTRAINT "financial_years_pkey" PRIMARY KEY ("fy_id")
);

-- CreateTable
CREATE TABLE "general_reimbursement" (
    "request_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "purpose" VARCHAR(255) NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "destination" VARCHAR(255) NOT NULL,
    "estimated_cost" DECIMAL,
    "status" "enum_general_reimbursement_status" NOT NULL,
    "type" VARCHAR(255) NOT NULL,
    "receipt_number" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "general_reimbursement_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "generated_custom_reports" (
    "report_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "template_id" INTEGER,
    "generated_by" INTEGER,
    "report_data" JSONB,
    "generated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "generated_custom_reports_pkey" PRIMARY KEY ("report_id")
);

-- CreateTable
CREATE TABLE "generated_reports" (
    "report_id" SERIAL NOT NULL,
    "agent_id" INTEGER,
    "org_id" INTEGER,
    "template_id" INTEGER,
    "report_data" JSONB,
    "generated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "generated_reports_pkey" PRIMARY KEY ("report_id")
);

-- CreateTable
CREATE TABLE "gratuities" (
    "gratuity_id" SERIAL NOT NULL,
    "gratuity_act_no" VARCHAR(100) NOT NULL,
    "gratuity_type" INTEGER,
    "org_id" INTEGER,
    "coverage_date" TIMESTAMPTZ(6),
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "gratuities_pkey" PRIMARY KEY ("gratuity_id")
);

-- CreateTable
CREATE TABLE "grievances" (
    "grievance_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "grievance_type" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "submission_date" TIMESTAMPTZ(6) NOT NULL,
    "status" "enum_grievances_status" NOT NULL DEFAULT 'Submitted',
    "resolution" TEXT,
    "resolved_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "grievances_pkey" PRIMARY KEY ("grievance_id")
);

-- CreateTable
CREATE TABLE "health_and_safety_incidents" (
    "incident_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "incident_type" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "date_occurred" TIMESTAMPTZ(6) NOT NULL,
    "reported_by" INTEGER NOT NULL,
    "status" "enum_health_and_safety_incidents_status" NOT NULL DEFAULT 'Reported',
    "resolution" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "health_and_safety_incidents_pkey" PRIMARY KEY ("incident_id")
);

-- CreateTable
CREATE TABLE "hrms_default_values" (
    "default_id" SERIAL NOT NULL,
    "segment" VARCHAR(255) NOT NULL,
    "category" VARCHAR(255) NOT NULL,
    "key" VARCHAR(255) NOT NULL,
    "value" TEXT NOT NULL,
    "data_type" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "hrms_default_values_pkey" PRIMARY KEY ("default_id")
);

-- CreateTable
CREATE TABLE "indian_festivals" (
    "festival_id" SERIAL NOT NULL,
    "festival_name" VARCHAR(255) NOT NULL,
    "is_national_holiday" BOOLEAN NOT NULL,
    "typical_month" INTEGER,

    CONSTRAINT "indian_festivals_pkey" PRIMARY KEY ("festival_id")
);

-- CreateTable
CREATE TABLE "indian_languages" (
    "language_id" SERIAL NOT NULL,
    "language_name" VARCHAR(255) NOT NULL,
    "is_official" BOOLEAN NOT NULL,

    CONSTRAINT "indian_languages_pkey" PRIMARY KEY ("language_id")
);

-- CreateTable
CREATE TABLE "indian_states" (
    "state_id" SERIAL NOT NULL,
    "state_name" VARCHAR(255) NOT NULL,
    "state_code" CHAR(2) NOT NULL,
    "is_union_territory" BOOLEAN NOT NULL,
    "capital_city" VARCHAR(255),

    CONSTRAINT "indian_states_pkey" PRIMARY KEY ("state_id")
);

-- CreateTable
CREATE TABLE "indian_time_zones" (
    "zone_id" SERIAL NOT NULL,
    "zone_name" VARCHAR(255) NOT NULL,
    "utc_offset" VARCHAR(6) NOT NULL,

    CONSTRAINT "indian_time_zones_pkey" PRIMARY KEY ("zone_id")
);

-- CreateTable
CREATE TABLE "interviews" (
    "interview_id" SERIAL NOT NULL,
    "application_id" INTEGER NOT NULL,
    "interviewer_id" INTEGER NOT NULL,
    "interview_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "interview_type" "enum_interviews_interview_type" NOT NULL,
    "feedback" TEXT,
    "status" "enum_interviews_status" NOT NULL DEFAULT 'scheduled',
    "start_time" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "end_time" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "interviews_pkey" PRIMARY KEY ("interview_id")
);

-- CreateTable
CREATE TABLE "invoice_items" (
    "item_id" SERIAL NOT NULL,
    "invoice_id" INTEGER,
    "description" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unit_price" DECIMAL NOT NULL,
    "total_price" DECIMAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "invoice_items_pkey" PRIMARY KEY ("item_id")
);

-- CreateTable
CREATE TABLE "job_applications" (
    "application_id" SERIAL NOT NULL,
    "posting_id" INTEGER NOT NULL,
    "dept_id" INTEGER NOT NULL,
    "applicant_id" INTEGER NOT NULL,
    "status" "enum_job_applications_status" NOT NULL DEFAULT 'applied',
    "applied_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "job_applications_pkey" PRIMARY KEY ("application_id")
);

-- CreateTable
CREATE TABLE "job_descriptions" (
    "job_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "job_title" VARCHAR(255) NOT NULL,
    "department" VARCHAR(255) NOT NULL,
    "responsibilities" TEXT NOT NULL,
    "qualifications" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "job_descriptions_pkey" PRIMARY KEY ("job_id")
);

-- CreateTable
CREATE TABLE "job_postings" (
    "job_posting_id" SERIAL NOT NULL,
    "dept_id" INTEGER NOT NULL,
    "job_title" VARCHAR(255) NOT NULL,
    "job_description" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "positions_available" VARCHAR(255) NOT NULL,
    "min_experience" VARCHAR(255) NOT NULL,
    "salary_range_min" VARCHAR(255) NOT NULL,
    "salary_range_max" VARCHAR(255) NOT NULL,
    "post_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closing_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "enum_job_postings_status" NOT NULL,
    "department" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "job_postings_pkey" PRIMARY KEY ("job_posting_id")
);

-- CreateTable
CREATE TABLE "leave_balances" (
    "balance_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "leave_type_id" INTEGER,
    "year" INTEGER NOT NULL,
    "total_leaves" DECIMAL NOT NULL,
    "used_leaves" DECIMAL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leave_balances_pkey" PRIMARY KEY ("balance_id")
);

-- CreateTable
CREATE TABLE "leave_requests" (
    "request_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "leave_type_id" INTEGER,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "reason" TEXT,
    "status" "enum_leave_requests_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leave_requests_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "leave_types" (
    "leave_type_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "leave_type_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "is_paid" BOOLEAN DEFAULT true,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leave_types_pkey" PRIMARY KEY ("leave_type_id")
);

-- CreateTable
CREATE TABLE "months" (
    "month_id" SERIAL NOT NULL,
    "month_name" VARCHAR(255) NOT NULL,
    "month_short_name" CHAR(3) NOT NULL,
    "month_number" INTEGER NOT NULL,

    CONSTRAINT "months_pkey" PRIMARY KEY ("month_id")
);

-- CreateTable
CREATE TABLE "navigation_menu" (
    "menu_id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "icon" VARCHAR(255),
    "route" VARCHAR(255) NOT NULL,
    "parent_id" INTEGER,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "navigation_menu_pkey" PRIMARY KEY ("menu_id")
);

-- CreateTable
CREATE TABLE "onboarding_checklists" (
    "checklist_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "task" VARCHAR(255) NOT NULL,
    "comments" TEXT,
    "status" "enum_onboarding_checklists_status" NOT NULL DEFAULT 'Pending',
    "due_date" TIMESTAMPTZ(6),
    "completed_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "onboarding_checklists_pkey" PRIMARY KEY ("checklist_id")
);

-- CreateTable
CREATE TABLE "org_acts" (
    "org_act_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "act_name" VARCHAR(255),
    "reg_no" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_acts_pkey" PRIMARY KEY ("org_act_id")
);

-- CreateTable
CREATE TABLE "org_banks" (
    "org_bank_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "bank_name" VARCHAR(255) NOT NULL,
    "account_no" VARCHAR(255) NOT NULL,
    "ifsc_no" VARCHAR(255) NOT NULL,
    "account_type" VARCHAR(255) NOT NULL,
    "is_primary" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "branch_name" VARCHAR(255) NOT NULL,

    CONSTRAINT "org_banks_pkey" PRIMARY KEY ("org_bank_id")
);

-- CreateTable
CREATE TABLE "org_benefit" (
    "benefit_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "bonus_status" BOOLEAN NOT NULL,
    "ex_gratia" BOOLEAN NOT NULL,
    "incentive_application" BOOLEAN NOT NULL,
    "ot_application" BOOLEAN NOT NULL,
    "labour_welfare_fund" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_benefit_pkey" PRIMARY KEY ("benefit_id")
);

-- CreateTable
CREATE TABLE "org_branches" (
    "branch_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "branch_name" VARCHAR(255) NOT NULL,
    "contact_number" VARCHAR(255),
    "contact_person" VARCHAR(255),
    "address" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "state" INTEGER,
    "city" VARCHAR(255),
    "locality" VARCHAR(255),
    "date_of_est" TIMESTAMPTZ(6),
    "email" VARCHAR(255),
    "country" VARCHAR(255),
    "pincode" VARCHAR(255),
    "landmark" VARCHAR(255),
    "status" BOOLEAN,

    CONSTRAINT "org_branches_pkey" PRIMARY KEY ("branch_id")
);

-- CreateTable
CREATE TABLE "org_configs" (
    "org_config_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "config_type" VARCHAR(255) NOT NULL,
    "entity_type" VARCHAR(255),
    "config_data" JSONB NOT NULL,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_configs_pkey" PRIMARY KEY ("org_config_id")
);

-- CreateTable
CREATE TABLE "org_esi" (
    "org_esi_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "is_esi" BOOLEAN DEFAULT false,
    "esi_code" VARCHAR(255),
    "coverage_date" TIMESTAMPTZ(6),
    "employee_contribution" DECIMAL(5,2),
    "employer_contribution" DECIMAL(5,2),
    "esi_office" VARCHAR(255),
    "address" VARCHAR(255),
    "city" VARCHAR(255),
    "state" INTEGER,
    "country" VARCHAR(255),
    "pincode" VARCHAR(255),
    "location" VARCHAR(255),
    "is_including_employee_ctc" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_esi_pkey" PRIMARY KEY ("org_esi_id")
);

-- CreateTable
CREATE TABLE "org_owners" (
    "owner_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "name" VARCHAR(255) NOT NULL,
    "designation" VARCHAR(255),
    "identity_no" VARCHAR(255),
    "pan" VARCHAR(255),
    "mobile_no" VARCHAR(255),
    "email" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMPTZ(6),
    "user_id" INTEGER,
    "phone" BIGINT,

    CONSTRAINT "org_owners_pkey" PRIMARY KEY ("owner_id")
);

-- CreateTable
CREATE TABLE "org_ptaxs" (
    "org_ptax_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "ptax_ec_code" VARCHAR(255),
    "ptax_rc_code" VARCHAR(255),
    "financial_year" INTEGER,
    "state" INTEGER,
    "status" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_ptaxs_pkey" PRIMARY KEY ("org_ptax_id")
);

-- CreateTable
CREATE TABLE "org_structure_logs" (
    "log_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "change_description" TEXT NOT NULL,
    "change_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_structure_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "org_subscriptions" (
    "subscription_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "plan_id" INTEGER,
    "start_date" DATE NOT NULL,
    "end_date" DATE,
    "status" "enum_org_subscriptions_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "org_subscriptions_pkey" PRIMARY KEY ("subscription_id")
);

-- CreateTable
CREATE TABLE "organizational_chart" (
    "chart_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "manager_id" INTEGER,
    "department_id" INTEGER NOT NULL,
    "position_id" INTEGER NOT NULL,
    "level" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "organizational_chart_pkey" PRIMARY KEY ("chart_id")
);

-- CreateTable
CREATE TABLE "organizations" (
    "org_id" SERIAL NOT NULL,
    "org_name" VARCHAR(255) NOT NULL,
    "registration_type" VARCHAR(255),
    "industry_type" VARCHAR(255),
    "email" VARCHAR(255),
    "phone" VARCHAR(255),
    "landline" VARCHAR(255),
    "pan" VARCHAR(255),
    "is_allow_lwf" BOOLEAN,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "domain_name" VARCHAR(255),
    "tan_no" VARCHAR(255),
    "domain_authorization" BOOLEAN DEFAULT false,
    "date_of_org" TIMESTAMPTZ(6),
    "payment_type" VARCHAR(255),
    "wages_type" VARCHAR(255),
    "address" VARCHAR(255),
    "locality" VARCHAR(255),
    "city" VARCHAR(255),
    "state" INTEGER,
    "country" VARCHAR(255),
    "pincode" VARCHAR(255),
    "logo" VARCHAR(255),
    "landmark" VARCHAR(255),
    "path" VARCHAR(255),
    "status" VARCHAR(50) NOT NULL DEFAULT 'active',

    CONSTRAINT "organizations_pkey" PRIMARY KEY ("org_id")
);

-- CreateTable
CREATE TABLE "payroll" (
    "payroll_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "status" "enum_payroll_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payroll_pkey" PRIMARY KEY ("payroll_id")
);

-- CreateTable
CREATE TABLE "payslip_details" (
    "detail_id" SERIAL NOT NULL,
    "payslip_id" INTEGER,
    "component_id" INTEGER,
    "amount" DECIMAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payslip_details_pkey" PRIMARY KEY ("detail_id")
);

-- CreateTable
CREATE TABLE "payslips" (
    "payslip_id" SERIAL NOT NULL,
    "payroll_id" INTEGER,
    "employee_id" INTEGER,
    "gross_salary" DECIMAL NOT NULL,
    "total_deductions" DECIMAL NOT NULL,
    "net_salary" DECIMAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payslips_pkey" PRIMARY KEY ("payslip_id")
);

-- CreateTable
CREATE TABLE "performance_metrics" (
    "metric_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "review_date" TIMESTAMPTZ(6) NOT NULL,
    "productivity_score" DOUBLE PRECISION,
    "quality_score" DOUBLE PRECISION,
    "attendance_score" DOUBLE PRECISION,
    "teamwork_score" DOUBLE PRECISION,
    "comments" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "performance_metrics_pkey" PRIMARY KEY ("metric_id")
);

-- CreateTable
CREATE TABLE "performance_report_details" (
    "detail_id" SERIAL NOT NULL,
    "report_id" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "avg_performance_score" DECIMAL(3,2),
    "completed_goals" INTEGER,
    "in_progress_goals" INTEGER,
    "overdue_goals" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "performance_report_details_pkey" PRIMARY KEY ("detail_id")
);

-- CreateTable
CREATE TABLE "performance_reports" (
    "report_id" SERIAL NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "department_id" INTEGER,
    "status" "enum_performance_reports_status" NOT NULL DEFAULT 'pending',
    "generated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "performance_reports_pkey" PRIMARY KEY ("report_id")
);

-- CreateTable
CREATE TABLE "performance_reviews" (
    "review_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "reviewer_id" INTEGER NOT NULL,
    "review_period_start" DATE,
    "review_period_end" DATE,
    "due_date" DATE,
    "status" VARCHAR(255),
    "overall_score" DECIMAL(3,2),
    "comments" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "performance_reviews_pkey" PRIMARY KEY ("review_id")
);

-- CreateTable
CREATE TABLE "permissions" (
    "permission_id" SERIAL NOT NULL,
    "permission_name" VARCHAR(255) NOT NULL,
    "permission_group" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("permission_id")
);

-- CreateTable
CREATE TABLE "pricing_plans" (
    "plan_id" SERIAL NOT NULL,
    "plan_name" VARCHAR(255) NOT NULL,
    "price_per_employee" DECIMAL NOT NULL,
    "features" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pricing_plans_pkey" PRIMARY KEY ("plan_id")
);

-- CreateTable
CREATE TABLE "projects" (
    "project_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "project_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6),
    "status" "enum_projects_status" NOT NULL DEFAULT 'Planning',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("project_id")
);

-- CreateTable
CREATE TABLE "ptaxs" (
    "ptax_id" SERIAL NOT NULL,
    "year" INTEGER NOT NULL,
    "to_year" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tax_cal" JSONB NOT NULL,
    "state_id" INTEGER NOT NULL,

    CONSTRAINT "ptaxs_pkey" PRIMARY KEY ("ptax_id")
);

-- CreateTable
CREATE TABLE "recruitment_logs" (
    "log_id" SERIAL NOT NULL,
    "job_posting_id" INTEGER,
    "application_id" INTEGER,
    "action" VARCHAR(255) NOT NULL,
    "performed_by" INTEGER NOT NULL,
    "details" TEXT,

    CONSTRAINT "recruitment_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "recruitment_pipeline" (
    "pipeline_id" SERIAL NOT NULL,
    "application_id" INTEGER NOT NULL,
    "stage" VARCHAR(255) NOT NULL,
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6),
    "status" "enum_recruitment_pipeline_status" NOT NULL DEFAULT 'in_progress',
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recruitment_pipeline_pkey" PRIMARY KEY ("pipeline_id")
);

-- CreateTable
CREATE TABLE "reimbursement" (
    "request_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "purpose" VARCHAR(255) NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "destination" VARCHAR(255) NOT NULL,
    "estimated_cost" DECIMAL,
    "status" "enum_reimbursement_status" NOT NULL,
    "type" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reimbursement_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "report_schedules" (
    "schedule_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "report_name" VARCHAR(255) NOT NULL,
    "schedule_type" "enum_report_schedules_schedule_type" NOT NULL,
    "next_run_date" TIMESTAMPTZ(6) NOT NULL,
    "recipients" JSON NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "report_schedules_pkey" PRIMARY KEY ("schedule_id")
);

-- CreateTable
CREATE TABLE "report_templates" (
    "template_id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "template_data" JSONB,

    CONSTRAINT "report_templates_pkey" PRIMARY KEY ("template_id")
);

-- CreateTable
CREATE TABLE "review_criteria" (
    "criterion_id" SERIAL NOT NULL,
    "review_id" INTEGER NOT NULL,
    "criterion" VARCHAR(255),
    "weight" DECIMAL(3,2),
    "score" DECIMAL(3,2),
    "comments" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_criteria_pkey" PRIMARY KEY ("criterion_id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "role_id" INTEGER NOT NULL,
    "permission_id" INTEGER NOT NULL,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("role_id")
);

-- CreateTable
CREATE TABLE "roles" (
    "role_id" SERIAL NOT NULL,
    "role_name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "is_default" BOOLEAN NOT NULL DEFAULT true,
    "org_id" BIGINT,
    "role_for" "enum_roles_role_for" NOT NULL,
    "created_by" BIGINT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("role_id")
);

-- CreateTable
CREATE TABLE "salary_components" (
    "component_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "component_name" VARCHAR(255) NOT NULL,
    "component_type" "enum_salary_components_component_type" NOT NULL,
    "is_taxable" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "salary_components_pkey" PRIMARY KEY ("component_id")
);

-- CreateTable
CREATE TABLE "salary_revision_history" (
    "revision_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "previous_salary" DECIMAL(10,2) NOT NULL,
    "new_salary" DECIMAL(10,2) NOT NULL,
    "effective_date" TIMESTAMPTZ(6) NOT NULL,
    "reason" VARCHAR(255),
    "approved_by" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "salary_revision_history_pkey" PRIMARY KEY ("revision_id")
);

-- CreateTable
CREATE TABLE "shifts" (
    "shift_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "shift_name" VARCHAR(255) NOT NULL,
    "start_time" TIME(6) NOT NULL,
    "end_time" TIME(6) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shifts_pkey" PRIMARY KEY ("shift_id")
);

-- CreateTable
CREATE TABLE "skills" (
    "skill_id" SERIAL NOT NULL,
    "skill_name" VARCHAR(255) NOT NULL,
    "skill_type" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "skills_pkey" PRIMARY KEY ("skill_id")
);

-- CreateTable
CREATE TABLE "subdomains" (
    "subdomain_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "subdomain" VARCHAR(63) NOT NULL,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "subdomains_pkey" PRIMARY KEY ("subdomain_id")
);

-- CreateTable
CREATE TABLE "system_default_configs" (
    "config_id" SERIAL NOT NULL,
    "config_type" VARCHAR(255) NOT NULL,
    "entity_type" VARCHAR(255),
    "config_data" JSONB NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "system_default_configs_pkey" PRIMARY KEY ("config_id")
);

-- CreateTable
CREATE TABLE "system_default_data" (
    "config_id" SERIAL NOT NULL,
    "config_type" VARCHAR(255) NOT NULL,
    "entity_type" VARCHAR(255),
    "config_key" VARCHAR(255) NOT NULL,
    "config_value" JSONB NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "system_default_data_pkey" PRIMARY KEY ("config_id")
);

-- CreateTable
CREATE TABLE "time_off_accrual_rules" (
    "rule_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "leave_type" VARCHAR(255) NOT NULL,
    "accrual_rate" DOUBLE PRECISION NOT NULL,
    "max_accrual" DOUBLE PRECISION,
    "start_date" TIMESTAMPTZ(6),
    "end_date" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "time_off_accrual_rules_pkey" PRIMARY KEY ("rule_id")
);

-- CreateTable
CREATE TABLE "timesheets" (
    "timesheet_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "date" DATE,
    "start_time" TIMESTAMPTZ(6),
    "end_time" TIMESTAMPTZ(6),
    "hours_worked" DECIMAL(4,2),
    "description" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "timesheets_pkey" PRIMARY KEY ("timesheet_id")
);

-- CreateTable
CREATE TABLE "training_feedback" (
    "feedback_id" SERIAL NOT NULL,
    "training_id" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "rating" INTEGER NOT NULL,
    "feedback" TEXT,
    "submitted_date" TIMESTAMPTZ(6) NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "training_feedback_pkey" PRIMARY KEY ("feedback_id")
);

-- CreateTable
CREATE TABLE "training_skills" (
    "training_skill_id" SERIAL NOT NULL,
    "training_id" INTEGER NOT NULL,
    "skill_id" INTEGER NOT NULL,

    CONSTRAINT "training_skills_pkey" PRIMARY KEY ("training_skill_id")
);

-- CreateTable
CREATE TABLE "trainings" (
    "training_id" SERIAL NOT NULL,
    "training_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "trainer_id" INTEGER,
    "start_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "end_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "location" VARCHAR(255),
    "max_participants" INTEGER,
    "department_id" INTEGER,
    "status" "enum_trainings_status" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trainings_pkey" PRIMARY KEY ("training_id")
);

-- CreateTable
CREATE TABLE "travel_reimbursement" (
    "request_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "purpose" VARCHAR(255) NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "destination" VARCHAR(255) NOT NULL,
    "estimated_cost" DECIMAL,
    "status" "enum_travel_reimbursement_status" NOT NULL,
    "type" VARCHAR(255),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "travel_reimbursement_pkey" PRIMARY KEY ("request_id")
);

-- CreateTable
CREATE TABLE "ui_component_configs" (
    "config_id" SERIAL NOT NULL,
    "component_id" INTEGER,
    "org_id" INTEGER,
    "config_data" JSONB NOT NULL,
    "is_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ui_component_configs_pkey" PRIMARY KEY ("config_id")
);

-- CreateTable
CREATE TABLE "ui_components" (
    "component_id" SERIAL NOT NULL,
    "component_type" VARCHAR(255) NOT NULL,
    "component_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "is_system" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ui_components_pkey" PRIMARY KEY ("component_id")
);

-- CreateTable
CREATE TABLE "user_active_views" (
    "active_view_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "org_id" INTEGER,
    "entity_type" VARCHAR(255) NOT NULL,
    "template_id" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_active_views_pkey" PRIMARY KEY ("active_view_id")
);

-- CreateTable
CREATE TABLE "user_logs" (
    "log_id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "log_message" TEXT NOT NULL,
    "log_date" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateTable
CREATE TABLE "user_roles" (
    "user_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "user_roles_pkey" PRIMARY KEY ("user_id","role_id")
);

-- CreateTable
CREATE TABLE "user_ui_preferences" (
    "preference_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "org_id" INTEGER,
    "preference_type" VARCHAR(255) NOT NULL,
    "preference_value" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_ui_preferences_pkey" PRIMARY KEY ("preference_id")
);

-- CreateTable
CREATE TABLE "user_view_preferences" (
    "preference_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "entity_type" VARCHAR(255) NOT NULL,
    "default_template_id" INTEGER,
    "org_id" INTEGER,
    "view_config" JSONB,
    "is_default" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_view_preferences_pkey" PRIMARY KEY ("preference_id")
);

-- CreateTable
CREATE TABLE "user_view_templates" (
    "template_id" SERIAL NOT NULL,
    "user_id" INTEGER,
    "org_id" INTEGER,
    "entity_type" VARCHAR(255) NOT NULL,
    "template_name" VARCHAR(255) NOT NULL,
    "view_config" JSONB NOT NULL,
    "is_default" BOOLEAN DEFAULT false,
    "is_system_default" BOOLEAN DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_view_templates_pkey" PRIMARY KEY ("template_id")
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" SERIAL NOT NULL,
    "username" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "user_type" "enum_users_user_type" NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "is_active" BOOLEAN DEFAULT false,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "weeks" (
    "week_id" SERIAL NOT NULL,
    "week_number" INTEGER NOT NULL,

    CONSTRAINT "weeks_pkey" PRIMARY KEY ("week_id")
);

-- CreateTable
CREATE TABLE "employee_benefits" (
    "employee_benefit_id" SERIAL NOT NULL,
    "salary_type" VARCHAR(255) NOT NULL,
    "salary_known" VARCHAR(255),
    "basic_salary" DOUBLE PRECISION,
    "gross_salary" DOUBLE PRECISION,
    "basic_percentage" DOUBLE PRECISION NOT NULL,
    "wages_type" VARCHAR(255),
    "wages_rate" DOUBLE PRECISION,
    "wages_payment_mode" TEXT,
    "wages_day" INTEGER,
    "payment_mode" VARCHAR(255) NOT NULL,
    "ot_rate" DOUBLE PRECISION,
    "labour_welfare_fund" VARCHAR(255) NOT NULL,
    "employee_id" INTEGER NOT NULL,

    CONSTRAINT "employee_benefits_pkey" PRIMARY KEY ("employee_benefit_id")
);

-- CreateTable
CREATE TABLE "employee_statutories" (
    "employee_statutory_id" SERIAL NOT NULL,
    "esi_availability" BOOLEAN NOT NULL,
    "esic_insurance_number" TEXT,
    "esic_registration_date" TIMESTAMP(3),
    "esic_card_attachment" TEXT,
    "epf_availability" BOOLEAN,
    "member_payroll" BOOLEAN,
    "epf_id_ac_no" TEXT,
    "uan_no" TEXT,
    "ppo_no" TEXT,
    "employee_contribution" TEXT,
    "retired_govt_employee" BOOLEAN NOT NULL,
    "epf_registration_date" TIMESTAMP(3),
    "epf_uan_attachment" TEXT,
    "bank_name" TEXT,
    "branch_name" TEXT,
    "account_number" TEXT,
    "ifsc_code" TEXT,
    "kyc_additional_info" JSONB,
    "employee_id" INTEGER NOT NULL,

    CONSTRAINT "employee_statutories_pkey" PRIMARY KEY ("employee_statutory_id")
);

-- CreateTable
CREATE TABLE "employee_allowences" (
    "employee_allowence_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "allowance_id" INTEGER NOT NULL,
    "allowance_name" TEXT,
    "allowance_type" TEXT,
    "allowance_value" DOUBLE PRECISION,
    "no_work_no_pay" BOOLEAN NOT NULL,
    "is_esi_wages" BOOLEAN NOT NULL,
    "is_epf_wages" BOOLEAN NOT NULL,

    CONSTRAINT "employee_allowences_pkey" PRIMARY KEY ("employee_allowence_id")
);

-- CreateTable
CREATE TABLE "employee_weekly_holidays" (
    "employee_weekly_holiday_id" SERIAL NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "sunday" BOOLEAN NOT NULL,
    "monday" BOOLEAN NOT NULL,
    "tuesday" BOOLEAN NOT NULL,
    "wednesday" BOOLEAN NOT NULL,
    "thursday" BOOLEAN NOT NULL,
    "friday" BOOLEAN NOT NULL,
    "saturday" BOOLEAN NOT NULL,
    "is_payable" BOOLEAN NOT NULL,

    CONSTRAINT "employee_weekly_holidays_pkey" PRIMARY KEY ("employee_weekly_holiday_id")
);

-- CreateTable
CREATE TABLE "employee_pay_and_kyc" (
    "employee_pay_and_kyc_id" SERIAL NOT NULL,
    "salary_type" TEXT NOT NULL,
    "payment_mode" TEXT,
    "ammount" TEXT,
    "payment_by" TEXT,
    "wages_type" TEXT,
    "wages_rate" TEXT,
    "wages_payment_mode" TEXT,
    "wages_day" TEXT,
    "bank_name" TEXT,
    "branch_name" TEXT,
    "account_number" TEXT,
    "ifsc_code" TEXT,
    "kyc_additional_info" JSONB,
    "employee_id" INTEGER NOT NULL,

    CONSTRAINT "employee_pay_and_kyc_pkey" PRIMARY KEY ("employee_pay_and_kyc_id")
);

-- CreateIndex
CREATE INDEX "agent_branding_agent_id_idx" ON "agent_branding"("agent_id");

-- CreateIndex
CREATE UNIQUE INDEX "agent_invoices_invoice_number_key" ON "agent_invoices"("invoice_number");

-- CreateIndex
CREATE INDEX "agent_invoices_agent_id_idx" ON "agent_invoices"("agent_id");

-- CreateIndex
CREATE INDEX "agent_invoices_org_id_idx" ON "agent_invoices"("org_id");

-- CreateIndex
CREATE INDEX "agent_invoices_status_idx" ON "agent_invoices"("status");

-- CreateIndex
CREATE INDEX "agents_company_name_idx" ON "agents"("company_name");

-- CreateIndex
CREATE INDEX "agents_user_id_idx" ON "agents"("user_id");

-- CreateIndex
CREATE INDEX "idx_allowance_masters_slug" ON "allowance_masters"("slug");

-- CreateIndex
CREATE INDEX "idx_allowances_org_id" ON "allowances"("org_id");

-- CreateIndex
CREATE INDEX "idx_allowances_slug" ON "allowances"("slug");

-- CreateIndex
CREATE INDEX "idx_announcements_org_id" ON "announcements"("org_id");

-- CreateIndex
CREATE INDEX "idx_announcements_publish_date" ON "announcements"("publish_date");

-- CreateIndex
CREATE UNIQUE INDEX "idx_api_endpoints_path_method" ON "api_endpoints"("path", "method");

-- CreateIndex
CREATE INDEX "asset_assignments_asset_id_idx" ON "asset_assignments"("asset_id");

-- CreateIndex
CREATE INDEX "asset_assignments_assigned_date_idx" ON "asset_assignments"("assigned_date");

-- CreateIndex
CREATE INDEX "asset_assignments_employee_id_idx" ON "asset_assignments"("employee_id");

-- CreateIndex
CREATE INDEX "asset_categories_category_name_idx" ON "asset_categories"("category_name");

-- CreateIndex
CREATE INDEX "asset_categories_org_id_idx" ON "asset_categories"("org_id");

-- CreateIndex
CREATE UNIQUE INDEX "assets_asset_code_idx" ON "assets"("asset_code");

-- CreateIndex
CREATE INDEX "assets_category_id_idx" ON "assets"("category_id");

-- CreateIndex
CREATE INDEX "assets_org_id_idx" ON "assets"("org_id");

-- CreateIndex
CREATE INDEX "assets_status_idx" ON "assets"("status");

-- CreateIndex
CREATE INDEX "attendance_date_idx" ON "attendance"("date");

-- CreateIndex
CREATE INDEX "attendance_employee_id_date_idx" ON "attendance"("employee_id", "date");

-- CreateIndex
CREATE INDEX "idx_audit_logs_new_data" ON "audit_logs"("new_data");

-- CreateIndex
CREATE INDEX "idx_audit_logs_table_name" ON "audit_logs"("table_name");

-- CreateIndex
CREATE INDEX "idx_audit_logs_timestamp" ON "audit_logs"("timestamp");

-- CreateIndex
CREATE INDEX "idx_audit_logs_user_id" ON "audit_logs"("user_id");

-- CreateIndex
CREATE INDEX "idx_bank_holidays_holiday_date" ON "bank_holidays"("holiday_date");

-- CreateIndex
CREATE INDEX "idx_benefits_plans_date_range" ON "benefits_plans"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "idx_benefits_plans_org_id" ON "benefits_plans"("org_id");

-- CreateIndex
CREATE INDEX "idx_company_calendar_events_org_id" ON "company_calendar_events"("org_id");

-- CreateIndex
CREATE INDEX "idx_company_calendar_events_start_date" ON "company_calendar_events"("start_date");

-- CreateIndex
CREATE INDEX "idx_company_policies_effective_date" ON "company_policies"("effective_date");

-- CreateIndex
CREATE INDEX "idx_company_policies_org_id" ON "company_policies"("org_id");

-- CreateIndex
CREATE INDEX "idx_custom_field_values_entity_id" ON "custom_field_values"("entity_id");

-- CreateIndex
CREATE INDEX "idx_custom_field_values_field_id" ON "custom_field_values"("field_id");

-- CreateIndex
CREATE INDEX "idx_custom_field_values_field_value" ON "custom_field_values" USING GIN ("field_value");

-- CreateIndex
CREATE INDEX "idx_custom_fields_org_id" ON "custom_fields"("org_id");

-- CreateIndex
CREATE INDEX "idx_custom_report_templates_org_id" ON "custom_report_templates"("org_id");

-- CreateIndex
CREATE INDEX "idx_custom_view_templates_org_id" ON "custom_view_templates"("org_id");

-- CreateIndex
CREATE INDEX "idx_dashboard_widgets_name" ON "dashboard_widgets"("name");

-- CreateIndex
CREATE UNIQUE INDEX "days_name_idx" ON "days"("day_name");

-- CreateIndex
CREATE UNIQUE INDEX "days_short_name_idx" ON "days"("day_short_name");

-- CreateIndex
CREATE INDEX "idx_departments_org_id" ON "departments"("org_id");

-- CreateIndex
CREATE INDEX "idx_designations_org_id" ON "designations"("org_id");

-- CreateIndex
CREATE INDEX "idx_document_logs_document_id" ON "document_logs"("document_id");

-- CreateIndex
CREATE INDEX "idx_document_types_org_id" ON "document_types"("org_id");

-- CreateIndex
CREATE INDEX "idx_documents_employee_id_type_id" ON "documents"("employee_id", "type_id");

-- CreateIndex
CREATE INDEX "idx_employee_benefits_enrollment_employee_id" ON "employee_benefits_enrollment"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_benefits_enrollment_plan_id" ON "employee_benefits_enrollment"("plan_id");

-- CreateIndex
CREATE INDEX "idx_employee_benefits_enrollment_status" ON "employee_benefits_enrollment"("status");

-- CreateIndex
CREATE INDEX "idx_employee_certifications_employee_id" ON "employee_certifications"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_certifications_expiry_date" ON "employee_certifications"("expiry_date");

-- CreateIndex
CREATE INDEX "idx_employee_certifications_name" ON "employee_certifications"("certification_name");

-- CreateIndex
CREATE INDEX "idx_employee_compliance_employee_id" ON "employee_compliance"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_contacts_employee_id" ON "employee_contacts"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_documents_document_type" ON "employee_documents"("document_type");

-- CreateIndex
CREATE INDEX "idx_employee_documents_employee_id" ON "employee_documents"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_engagement_surveys_employee_id" ON "employee_engagement_surveys"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_engagement_surveys_survey_date" ON "employee_engagement_surveys"("survey_date");

-- CreateIndex
CREATE INDEX "idx_employee_family_employee_id" ON "employee_family"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_nominee_employee_id" ON "employee_nominee"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_positions_employee_id" ON "employee_positions"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_project_assignments_date_range" ON "employee_project_assignments"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "idx_employee_project_assignments_employee_id" ON "employee_project_assignments"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_project_assignments_project_id" ON "employee_project_assignments"("project_id");

-- CreateIndex
CREATE INDEX "idx_employee_recognitions_date_awarded" ON "employee_recognitions"("date_awarded");

-- CreateIndex
CREATE INDEX "idx_employee_recognitions_employee_id" ON "employee_recognitions"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_recognitions_type" ON "employee_recognitions"("recognition_type");

-- CreateIndex
CREATE INDEX "idx_employee_referrals_job_opening_id" ON "employee_referrals"("job_opening_id");

-- CreateIndex
CREATE INDEX "idx_employee_referrals_referrer_id" ON "employee_referrals"("referrer_id");

-- CreateIndex
CREATE INDEX "idx_employee_referrals_status" ON "employee_referrals"("status");

-- CreateIndex
CREATE INDEX "idx_employee_salary_structure_employee_dates" ON "employee_salary_structure"("employee_id", "effective_from", "effective_to");

-- CreateIndex
CREATE INDEX "idx_employee_self_service_configs_is_enabled" ON "employee_self_service_configs"("is_enabled");

-- CreateIndex
CREATE INDEX "idx_employee_self_service_configs_name" ON "employee_self_service_configs"("config_name");

-- CreateIndex
CREATE INDEX "idx_employee_self_service_configs_org_id" ON "employee_self_service_configs"("org_id");

-- CreateIndex
CREATE INDEX "employee_shifts_date_range_idx" ON "employee_shifts"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "employee_shifts_employee_id_idx" ON "employee_shifts"("employee_id");

-- CreateIndex
CREATE INDEX "employee_shifts_shift_id_idx" ON "employee_shifts"("shift_id");

-- CreateIndex
CREATE INDEX "idx_employee_skill_matrix_employee_id" ON "employee_skill_matrix"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_skill_matrix_skill_name" ON "employee_skill_matrix"("skill_name");

-- CreateIndex
CREATE INDEX "idx_employee_skills_employee_id" ON "employee_skills"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_skills_skill_name" ON "employee_skills"("skill_name");

-- CreateIndex
CREATE UNIQUE INDEX "employee_trainings_employee_id_training_id" ON "employee_trainings"("employee_id", "training_id");

-- CreateIndex
CREATE INDEX "idx_employees_org_id" ON "employees"("org_id");

-- CreateIndex
CREATE INDEX "idx_employees_search" ON "employees" USING GIN ("search_vector");

-- CreateIndex
CREATE INDEX "idx_exit_interviews_employee_id" ON "exit_interviews"("employee_id");

-- CreateIndex
CREATE INDEX "idx_exit_interviews_exit_date" ON "exit_interviews"("exit_date");

-- CreateIndex
CREATE INDEX "idx_expense_claim_details_claim_id" ON "expense_claim_details"("claim_id");

-- CreateIndex
CREATE INDEX "idx_expense_claims_employee_id" ON "expense_claims"("employee_id");

-- CreateIndex
CREATE INDEX "idx_expense_claims_travel_request_id" ON "expense_claims"("travel_request_id");

-- CreateIndex
CREATE INDEX "idx_external_contractors_date_range" ON "external_contractors"("contract_start_date", "contract_end_date");

-- CreateIndex
CREATE INDEX "idx_external_contractors_org_id" ON "external_contractors"("org_id");

-- CreateIndex
CREATE INDEX "idx_external_contractors_status" ON "external_contractors"("status");

-- CreateIndex
CREATE UNIQUE INDEX "idx_financial_years_fy_code" ON "financial_years"("fy_code");

-- CreateIndex
CREATE INDEX "idx_general_reimbursement_employee_id" ON "general_reimbursement"("employee_id");

-- CreateIndex
CREATE INDEX "idx_generated_custom_reports_generated_by" ON "generated_custom_reports"("generated_by");

-- CreateIndex
CREATE INDEX "idx_generated_custom_reports_org_id" ON "generated_custom_reports"("org_id");

-- CreateIndex
CREATE INDEX "idx_generated_custom_reports_template_id" ON "generated_custom_reports"("template_id");

-- CreateIndex
CREATE INDEX "idx_generated_reports_agent_id" ON "generated_reports"("agent_id");

-- CreateIndex
CREATE INDEX "idx_generated_reports_org_id" ON "generated_reports"("org_id");

-- CreateIndex
CREATE UNIQUE INDEX "gratuities_gratuity_act_no_key" ON "gratuities"("gratuity_act_no");

-- CreateIndex
CREATE INDEX "idx_gratuities_org_id" ON "gratuities"("org_id");

-- CreateIndex
CREATE INDEX "idx_grievances_employee_id" ON "grievances"("employee_id");

-- CreateIndex
CREATE INDEX "idx_grievances_status" ON "grievances"("status");

-- CreateIndex
CREATE INDEX "idx_health_safety_incidents_date" ON "health_and_safety_incidents"("date_occurred");

-- CreateIndex
CREATE INDEX "idx_health_safety_incidents_org_id" ON "health_and_safety_incidents"("org_id");

-- CreateIndex
CREATE INDEX "idx_health_safety_incidents_status" ON "health_and_safety_incidents"("status");

-- CreateIndex
CREATE INDEX "idx_health_safety_incidents_type" ON "health_and_safety_incidents"("incident_type");

-- CreateIndex
CREATE UNIQUE INDEX "idx_unique_default_value" ON "hrms_default_values"("segment", "category", "key");

-- CreateIndex
CREATE INDEX "idx_indian_festivals_is_national_holiday" ON "indian_festivals"("is_national_holiday");

-- CreateIndex
CREATE INDEX "idx_indian_languages_is_official" ON "indian_languages"("is_official");

-- CreateIndex
CREATE INDEX "idx_indian_states_state_code" ON "indian_states"("state_code");

-- CreateIndex
CREATE INDEX "idx_interviews_application_id" ON "interviews"("application_id");

-- CreateIndex
CREATE INDEX "idx_interviews_interviewer_id" ON "interviews"("interviewer_id");

-- CreateIndex
CREATE INDEX "idx_interviews_status" ON "interviews"("status");

-- CreateIndex
CREATE INDEX "idx_invoice_items_invoice_id" ON "invoice_items"("invoice_id");

-- CreateIndex
CREATE INDEX "idx_job_descriptions_department" ON "job_descriptions"("department");

-- CreateIndex
CREATE INDEX "idx_job_descriptions_org_title" ON "job_descriptions"("org_id", "job_title");

-- CreateIndex
CREATE UNIQUE INDEX "idx_leave_balances_employee_leave_year" ON "leave_balances"("employee_id", "leave_type_id", "year");

-- CreateIndex
CREATE INDEX "idx_leave_requests_employee_dates" ON "leave_requests"("employee_id", "start_date", "end_date");

-- CreateIndex
CREATE INDEX "idx_leave_requests_employee_id_status" ON "leave_requests"("employee_id", "status");

-- CreateIndex
CREATE INDEX "idx_leave_types_org_id" ON "leave_types"("org_id");

-- CreateIndex
CREATE UNIQUE INDEX "months_name_idx" ON "months"("month_name");

-- CreateIndex
CREATE UNIQUE INDEX "months_number_idx" ON "months"("month_number");

-- CreateIndex
CREATE INDEX "idx_navigation_menu_display_order" ON "navigation_menu"("display_order");

-- CreateIndex
CREATE INDEX "idx_navigation_menu_parent_id" ON "navigation_menu"("parent_id");

-- CreateIndex
CREATE INDEX "idx_onboarding_checklists_employee_id" ON "onboarding_checklists"("employee_id");

-- CreateIndex
CREATE INDEX "idx_onboarding_checklists_status" ON "onboarding_checklists"("status");

-- CreateIndex
CREATE INDEX "idx_org_branches_org_id" ON "org_branches"("org_id");

-- CreateIndex
CREATE INDEX "idx_org_configs_org_id" ON "org_configs"("org_id");

-- CreateIndex
CREATE INDEX "idx_org_configs_type" ON "org_configs"("config_type", "entity_type");

-- CreateIndex
CREATE INDEX "idx_org_esi_esi_code" ON "org_esi"("esi_code");

-- CreateIndex
CREATE INDEX "idx_org_owners_org_id" ON "org_owners"("org_id");

-- CreateIndex
CREATE INDEX "idx_org_structure_logs_org_id" ON "org_structure_logs"("org_id");

-- CreateIndex
CREATE INDEX "idx_org_subscriptions_org_id" ON "org_subscriptions"("org_id");

-- CreateIndex
CREATE INDEX "idx_org_subscriptions_plan_id" ON "org_subscriptions"("plan_id");

-- CreateIndex
CREATE INDEX "idx_organizational_chart_department_id" ON "organizational_chart"("department_id");

-- CreateIndex
CREATE INDEX "idx_organizational_chart_employee_id" ON "organizational_chart"("employee_id");

-- CreateIndex
CREATE INDEX "idx_organizational_chart_manager_id" ON "organizational_chart"("manager_id");

-- CreateIndex
CREATE INDEX "idx_organizations_org_name" ON "organizations"("org_name");

-- CreateIndex
CREATE UNIQUE INDEX "idx_payroll_org_month_year" ON "payroll"("org_id", "month", "year");

-- CreateIndex
CREATE INDEX "idx_payslip_details_component_id" ON "payslip_details"("component_id");

-- CreateIndex
CREATE INDEX "idx_payslip_details_payslip_id" ON "payslip_details"("payslip_id");

-- CreateIndex
CREATE UNIQUE INDEX "idx_payslips_payroll_id_employee_id" ON "payslips"("payroll_id", "employee_id");

-- CreateIndex
CREATE INDEX "idx_performance_metrics_employee_id" ON "performance_metrics"("employee_id");

-- CreateIndex
CREATE INDEX "idx_performance_metrics_review_date" ON "performance_metrics"("review_date");

-- CreateIndex
CREATE UNIQUE INDEX "permissions_permission_name_key" ON "permissions"("permission_name");

-- CreateIndex
CREATE UNIQUE INDEX "idx_pricing_plans_plan_name" ON "pricing_plans"("plan_name");

-- CreateIndex
CREATE INDEX "idx_projects_date_range" ON "projects"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "idx_projects_org_id" ON "projects"("org_id");

-- CreateIndex
CREATE INDEX "idx_projects_status" ON "projects"("status");

-- CreateIndex
CREATE INDEX "idx_recruitment_pipeline_application_id" ON "recruitment_pipeline"("application_id");

-- CreateIndex
CREATE INDEX "idx_recruitment_pipeline_stage_status" ON "recruitment_pipeline"("stage", "status");

-- CreateIndex
CREATE INDEX "idx_reimbursement_employee_id" ON "reimbursement"("employee_id");

-- CreateIndex
CREATE INDEX "idx_report_schedules_is_active" ON "report_schedules"("is_active");

-- CreateIndex
CREATE INDEX "idx_report_schedules_next_run_date" ON "report_schedules"("next_run_date");

-- CreateIndex
CREATE INDEX "idx_report_schedules_org_id" ON "report_schedules"("org_id");

-- CreateIndex
CREATE UNIQUE INDEX "roles_role_name_key" ON "roles"("role_name");

-- CreateIndex
CREATE INDEX "idx_salary_components_org_id" ON "salary_components"("org_id");

-- CreateIndex
CREATE INDEX "idx_salary_revision_effective_date" ON "salary_revision_history"("effective_date");

-- CreateIndex
CREATE INDEX "idx_salary_revision_employee_id" ON "salary_revision_history"("employee_id");

-- CreateIndex
CREATE INDEX "shifts_name_idx" ON "shifts"("shift_name");

-- CreateIndex
CREATE INDEX "shifts_org_id_idx" ON "shifts"("org_id");

-- CreateIndex
CREATE UNIQUE INDEX "idx_subdomains_subdomain" ON "subdomains"("subdomain");

-- CreateIndex
CREATE INDEX "idx_subdomains_org_id" ON "subdomains"("org_id");

-- CreateIndex
CREATE INDEX "idx_system_default_configs_type" ON "system_default_configs"("config_type", "entity_type");

-- CreateIndex
CREATE UNIQUE INDEX "idx_system_default_datas" ON "system_default_data"("config_type", "entity_type", "config_key");

-- CreateIndex
CREATE INDEX "idx_time_off_accrual_rules_date_range" ON "time_off_accrual_rules"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "idx_time_off_accrual_rules_org_leave_type" ON "time_off_accrual_rules"("org_id", "leave_type");

-- CreateIndex
CREATE INDEX "idx_training_feedback_employee_id" ON "training_feedback"("employee_id");

-- CreateIndex
CREATE INDEX "idx_training_feedback_training_id" ON "training_feedback"("training_id");

-- CreateIndex
CREATE INDEX "trainings_department_id" ON "trainings"("department_id");

-- CreateIndex
CREATE INDEX "trainings_status" ON "trainings"("status");

-- CreateIndex
CREATE INDEX "trainings_trainer_id" ON "trainings"("trainer_id");

-- CreateIndex
CREATE INDEX "idx_travel_reimbursement_employee_id" ON "travel_reimbursement"("employee_id");

-- CreateIndex
CREATE INDEX "idx_ui_component_configs_org_id" ON "ui_component_configs"("org_id");

-- CreateIndex
CREATE INDEX "idx_user_active_views_entity_type" ON "user_active_views"("entity_type");

-- CreateIndex
CREATE INDEX "idx_user_active_views_org_id" ON "user_active_views"("org_id");

-- CreateIndex
CREATE INDEX "idx_user_active_views_user_id" ON "user_active_views"("user_id");

-- CreateIndex
CREATE INDEX "idx_user_logs_user_id" ON "user_logs"("user_id");

-- CreateIndex
CREATE INDEX "idx_user_ui_preferences_org_id" ON "user_ui_preferences"("org_id");

-- CreateIndex
CREATE INDEX "idx_user_ui_preferences_type" ON "user_ui_preferences"("preference_type");

-- CreateIndex
CREATE INDEX "idx_user_ui_preferences_user_id" ON "user_ui_preferences"("user_id");

-- CreateIndex
CREATE INDEX "idx_user_view_preferences_entity_type" ON "user_view_preferences"("entity_type");

-- CreateIndex
CREATE INDEX "idx_user_view_preferences_org_id" ON "user_view_preferences"("org_id");

-- CreateIndex
CREATE INDEX "idx_user_view_preferences_user_id" ON "user_view_preferences"("user_id");

-- CreateIndex
CREATE INDEX "idx_user_view_templates_entity_type" ON "user_view_templates"("entity_type");

-- CreateIndex
CREATE INDEX "idx_user_view_templates_org_id" ON "user_view_templates"("org_id");

-- CreateIndex
CREATE INDEX "idx_user_view_templates_user_id" ON "user_view_templates"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "idx_users_user_type" ON "users"("user_type");

-- CreateIndex
CREATE UNIQUE INDEX "weeks_number_idx" ON "weeks"("week_number");

-- CreateIndex
CREATE INDEX "idx_employees_employee_id" ON "employee_benefits"("employee_id");

-- CreateIndex
CREATE UNIQUE INDEX "employee_statutories_esic_insurance_number_key" ON "employee_statutories"("esic_insurance_number");

-- CreateIndex
CREATE UNIQUE INDEX "employee_statutories_uan_no_key" ON "employee_statutories"("uan_no");

-- CreateIndex
CREATE UNIQUE INDEX "employee_statutories_ppo_no_key" ON "employee_statutories"("ppo_no");

-- CreateIndex
CREATE INDEX "idx_employee_statutories_employee_id" ON "employee_statutories"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employee_id" ON "employee_allowences"("employee_id");

-- CreateIndex
CREATE INDEX "idx_employees_allowance_id" ON "employee_allowences"("allowance_id");

-- CreateIndex
CREATE INDEX "idx_employee_weekly_employee_id" ON "employee_weekly_holidays"("employee_id");

-- CreateIndex
CREATE UNIQUE INDEX "employee_pay_and_kyc_payment_mode_key" ON "employee_pay_and_kyc"("payment_mode");

-- CreateIndex
CREATE UNIQUE INDEX "employee_pay_and_kyc_wages_day_key" ON "employee_pay_and_kyc"("wages_day");

-- CreateIndex
CREATE INDEX "idx_employee_pay_and_kyc_employee_id" ON "employee_pay_and_kyc"("employee_id");

-- AddForeignKey
ALTER TABLE "agent_branding" ADD CONSTRAINT "agent_branding_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "agents"("agent_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agent_invoices" ADD CONSTRAINT "agent_invoices_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "agents"("agent_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agent_invoices" ADD CONSTRAINT "agent_invoices_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agent_organizations" ADD CONSTRAINT "agent_organizations_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "agents"("agent_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agent_organizations" ADD CONSTRAINT "agent_organizations_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agents" ADD CONSTRAINT "agents_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "allowances" ADD CONSTRAINT "allowances_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_asset_id_fkey" FOREIGN KEY ("asset_id") REFERENCES "assets"("asset_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "asset_assignments" ADD CONSTRAINT "asset_assignments_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "asset_categories" ADD CONSTRAINT "asset_categories_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "asset_categories"("category_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_current_holder_fkey" FOREIGN KEY ("current_holder") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "bank_holidays" ADD CONSTRAINT "bank_holidays_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "benefits_plans" ADD CONSTRAINT "benefits_plans_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "company_calendar_events" ADD CONSTRAINT "company_calendar_events_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "company_calendar_events" ADD CONSTRAINT "company_calendar_events_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "company_policies" ADD CONSTRAINT "company_policies_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "compliance_logs" ADD CONSTRAINT "compliance_logs_performed_by_fkey" FOREIGN KEY ("performed_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "compliance_logs" ADD CONSTRAINT "compliance_logs_requirement_id_fkey" FOREIGN KEY ("requirement_id") REFERENCES "compliance_requirements"("requirement_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "compliance_settings" ADD CONSTRAINT "compliance_settings_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "complience" ADD CONSTRAINT "complience_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_field_values" ADD CONSTRAINT "custom_field_values_field_id_fkey" FOREIGN KEY ("field_id") REFERENCES "custom_fields"("field_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_fields" ADD CONSTRAINT "custom_fields_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_report_templates" ADD CONSTRAINT "custom_report_templates_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_report_templates" ADD CONSTRAINT "custom_report_templates_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_view_templates" ADD CONSTRAINT "custom_view_templates_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "custom_view_templates" ADD CONSTRAINT "custom_view_templates_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "designations" ADD CONSTRAINT "designations_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "designations" ADD CONSTRAINT "designations_dept_id_fkey" FOREIGN KEY ("dept_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "document_logs" ADD CONSTRAINT "document_logs_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "employee_documents"("document_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "document_logs" ADD CONSTRAINT "document_logs_performed_by_fkey" FOREIGN KEY ("performed_by") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "document_types" ADD CONSTRAINT "document_types_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_type_id_fkey" FOREIGN KEY ("type_id") REFERENCES "document_types"("type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_benefits_enrollment" ADD CONSTRAINT "employee_benefits_enrollment_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_benefits_enrollment" ADD CONSTRAINT "employee_benefits_enrollment_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "benefits_plans"("plan_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_certifications" ADD CONSTRAINT "employee_certifications_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_compliance" ADD CONSTRAINT "employee_compliance_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_compliance" ADD CONSTRAINT "employee_compliance_requirement_id_fkey" FOREIGN KEY ("requirement_id") REFERENCES "employee_compliance"("compliance_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_contacts" ADD CONSTRAINT "employee_contacts_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_documents" ADD CONSTRAINT "employee_documents_document_type_id_fkey" FOREIGN KEY ("document_type_id") REFERENCES "document_types"("type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_documents" ADD CONSTRAINT "employee_documents_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_engagement_surveys" ADD CONSTRAINT "employee_engagement_surveys_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_family" ADD CONSTRAINT "employee_family_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_nominee" ADD CONSTRAINT "employee_nominee_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_goals" ADD CONSTRAINT "employee_goals_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_handbook" ADD CONSTRAINT "employee_handbook_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_handbook" ADD CONSTRAINT "employee_handbook_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_handbook" ADD CONSTRAINT "employee_handbook_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_notifications" ADD CONSTRAINT "employee_notifications_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_positions" ADD CONSTRAINT "employee_positions_dept_id_fkey" FOREIGN KEY ("dept_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_positions" ADD CONSTRAINT "employee_positions_designation_id_fkey" FOREIGN KEY ("designation_id") REFERENCES "designations"("designation_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_positions" ADD CONSTRAINT "employee_positions_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_project_assignments" ADD CONSTRAINT "employee_project_assignments_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_project_assignments" ADD CONSTRAINT "employee_project_assignments_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("project_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_recognitions" ADD CONSTRAINT "employee_recognitions_awarded_by_fkey" FOREIGN KEY ("awarded_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_recognitions" ADD CONSTRAINT "employee_recognitions_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_referrals" ADD CONSTRAINT "employee_referrals_job_opening_id_fkey" FOREIGN KEY ("job_opening_id") REFERENCES "job_postings"("job_posting_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_referrals" ADD CONSTRAINT "employee_referrals_referrer_id_fkey" FOREIGN KEY ("referrer_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_salary_structure" ADD CONSTRAINT "employee_salary_structure_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "salary_components"("component_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_salary_structure" ADD CONSTRAINT "employee_salary_structure_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_self_service_configs" ADD CONSTRAINT "employee_self_service_configs_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_shifts" ADD CONSTRAINT "employee_shifts_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_shifts" ADD CONSTRAINT "employee_shifts_shift_id_fkey" FOREIGN KEY ("shift_id") REFERENCES "shifts"("shift_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_skill_matrix" ADD CONSTRAINT "employee_skill_matrix_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_skills" ADD CONSTRAINT "employee_skills_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_trainings" ADD CONSTRAINT "employee_trainings_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_trainings" ADD CONSTRAINT "employee_trainings_training_id_fkey" FOREIGN KEY ("training_id") REFERENCES "trainings"("training_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "epf_organizations" ADD CONSTRAINT "epf_organizations_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "exit_interviews" ADD CONSTRAINT "exit_interviews_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "exit_interviews" ADD CONSTRAINT "exit_interviews_interviewer_id_fkey" FOREIGN KEY ("interviewer_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "expense_claim_details" ADD CONSTRAINT "expense_claim_details_claim_id_fkey" FOREIGN KEY ("claim_id") REFERENCES "expense_claims"("claim_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "expense_claims" ADD CONSTRAINT "expense_claims_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "expense_claims" ADD CONSTRAINT "expense_claims_travel_request_id_fkey" FOREIGN KEY ("travel_request_id") REFERENCES "reimbursement"("request_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "external_contractors" ADD CONSTRAINT "external_contractors_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "general_reimbursement" ADD CONSTRAINT "general_reimbursement_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_custom_reports" ADD CONSTRAINT "generated_custom_reports_generated_by_fkey" FOREIGN KEY ("generated_by") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_custom_reports" ADD CONSTRAINT "generated_custom_reports_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_custom_reports" ADD CONSTRAINT "generated_custom_reports_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "custom_report_templates"("template_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_reports" ADD CONSTRAINT "generated_reports_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "agents"("agent_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_reports" ADD CONSTRAINT "generated_reports_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "generated_reports" ADD CONSTRAINT "generated_reports_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "report_templates"("template_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "gratuities" ADD CONSTRAINT "gratuities_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "grievances" ADD CONSTRAINT "grievances_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "health_and_safety_incidents" ADD CONSTRAINT "health_and_safety_incidents_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "health_and_safety_incidents" ADD CONSTRAINT "health_and_safety_incidents_reported_by_fkey" FOREIGN KEY ("reported_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "indian_festivals" ADD CONSTRAINT "indian_festivals_typical_month_fkey" FOREIGN KEY ("typical_month") REFERENCES "months"("month_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "interviews" ADD CONSTRAINT "interviews_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "job_applications"("application_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "interviews" ADD CONSTRAINT "interviews_interviewer_id_fkey" FOREIGN KEY ("interviewer_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "agent_invoices"("invoice_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_applicant_id_fkey" FOREIGN KEY ("applicant_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_dept_id_fkey" FOREIGN KEY ("dept_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_posting_id_fkey" FOREIGN KEY ("posting_id") REFERENCES "job_postings"("job_posting_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "job_descriptions" ADD CONSTRAINT "job_descriptions_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_dept_id_fkey" FOREIGN KEY ("dept_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_leave_type_id_fkey" FOREIGN KEY ("leave_type_id") REFERENCES "leave_types"("leave_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_requests" ADD CONSTRAINT "leave_requests_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_requests" ADD CONSTRAINT "leave_requests_leave_type_id_fkey" FOREIGN KEY ("leave_type_id") REFERENCES "leave_types"("leave_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_types" ADD CONSTRAINT "leave_types_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "navigation_menu" ADD CONSTRAINT "navigation_menu_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "navigation_menu"("menu_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "onboarding_checklists" ADD CONSTRAINT "onboarding_checklists_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_acts" ADD CONSTRAINT "org_acts_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_banks" ADD CONSTRAINT "org_banks_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_benefit" ADD CONSTRAINT "org_benefit_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET DEFAULT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "org_branches" ADD CONSTRAINT "org_branches_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_branches" ADD CONSTRAINT "org_branches_state_fkey" FOREIGN KEY ("state") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_configs" ADD CONSTRAINT "org_configs_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_esi" ADD CONSTRAINT "org_esi_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_owners" ADD CONSTRAINT "org_owners_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_owners" ADD CONSTRAINT "org_owners_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_ptaxs" ADD CONSTRAINT "org_ptaxs_financial_year_fkey" FOREIGN KEY ("financial_year") REFERENCES "ptaxs"("ptax_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_ptaxs" ADD CONSTRAINT "org_ptaxs_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_ptaxs" ADD CONSTRAINT "org_ptaxs_state_fkey" FOREIGN KEY ("state") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_structure_logs" ADD CONSTRAINT "org_structure_logs_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_subscriptions" ADD CONSTRAINT "org_subscriptions_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "org_subscriptions" ADD CONSTRAINT "org_subscriptions_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "pricing_plans"("plan_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "organizational_chart" ADD CONSTRAINT "organizational_chart_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "organizational_chart" ADD CONSTRAINT "organizational_chart_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "organizational_chart" ADD CONSTRAINT "organizational_chart_manager_id_fkey" FOREIGN KEY ("manager_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "organizational_chart" ADD CONSTRAINT "organizational_chart_position_id_fkey" FOREIGN KEY ("position_id") REFERENCES "employee_positions"("position_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_state_fkey" FOREIGN KEY ("state") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "payroll" ADD CONSTRAINT "payroll_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "payslip_details" ADD CONSTRAINT "payslip_details_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "salary_components"("component_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "payslip_details" ADD CONSTRAINT "payslip_details_payslip_id_fkey" FOREIGN KEY ("payslip_id") REFERENCES "payslips"("payslip_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "payslips" ADD CONSTRAINT "payslips_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "payslips" ADD CONSTRAINT "payslips_payroll_id_fkey" FOREIGN KEY ("payroll_id") REFERENCES "payroll"("payroll_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_metrics" ADD CONSTRAINT "performance_metrics_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_report_details" ADD CONSTRAINT "performance_report_details_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_report_details" ADD CONSTRAINT "performance_report_details_report_id_fkey" FOREIGN KEY ("report_id") REFERENCES "performance_reports"("report_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_reports" ADD CONSTRAINT "performance_reports_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_reviews" ADD CONSTRAINT "performance_reviews_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "performance_reviews" ADD CONSTRAINT "performance_reviews_reviewer_id_fkey" FOREIGN KEY ("reviewer_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recruitment_logs" ADD CONSTRAINT "recruitment_logs_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "job_applications"("application_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recruitment_logs" ADD CONSTRAINT "recruitment_logs_job_posting_id_fkey" FOREIGN KEY ("job_posting_id") REFERENCES "job_postings"("job_posting_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recruitment_logs" ADD CONSTRAINT "recruitment_logs_performed_by_fkey" FOREIGN KEY ("performed_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recruitment_pipeline" ADD CONSTRAINT "recruitment_pipeline_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "job_applications"("application_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "reimbursement" ADD CONSTRAINT "reimbursement_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "report_schedules" ADD CONSTRAINT "report_schedules_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "review_criteria" ADD CONSTRAINT "review_criteria_review_id_fkey" FOREIGN KEY ("review_id") REFERENCES "performance_reviews"("review_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "permissions"("permission_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salary_components" ADD CONSTRAINT "salary_components_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salary_revision_history" ADD CONSTRAINT "salary_revision_history_approved_by_fkey" FOREIGN KEY ("approved_by") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salary_revision_history" ADD CONSTRAINT "salary_revision_history_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "shifts" ADD CONSTRAINT "shifts_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "subdomains" ADD CONSTRAINT "subdomains_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "time_off_accrual_rules" ADD CONSTRAINT "time_off_accrual_rules_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "timesheets" ADD CONSTRAINT "timesheets_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_feedback" ADD CONSTRAINT "training_feedback_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_feedback" ADD CONSTRAINT "training_feedback_training_id_fkey" FOREIGN KEY ("training_id") REFERENCES "trainings"("training_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_skills" ADD CONSTRAINT "training_skills_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("skill_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "training_skills" ADD CONSTRAINT "training_skills_training_id_fkey" FOREIGN KEY ("training_id") REFERENCES "trainings"("training_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "trainings" ADD CONSTRAINT "trainings_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "trainings" ADD CONSTRAINT "trainings_trainer_id_fkey" FOREIGN KEY ("trainer_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "travel_reimbursement" ADD CONSTRAINT "travel_reimbursement_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ui_component_configs" ADD CONSTRAINT "ui_component_configs_component_id_fkey" FOREIGN KEY ("component_id") REFERENCES "ui_components"("component_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ui_component_configs" ADD CONSTRAINT "ui_component_configs_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_active_views" ADD CONSTRAINT "user_active_views_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_active_views" ADD CONSTRAINT "user_active_views_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "user_view_templates"("template_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_active_views" ADD CONSTRAINT "user_active_views_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_logs" ADD CONSTRAINT "user_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_ui_preferences" ADD CONSTRAINT "user_ui_preferences_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_ui_preferences" ADD CONSTRAINT "user_ui_preferences_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_view_preferences" ADD CONSTRAINT "user_view_preferences_default_template_id_fkey" FOREIGN KEY ("default_template_id") REFERENCES "user_view_templates"("template_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_view_preferences" ADD CONSTRAINT "user_view_preferences_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_view_templates" ADD CONSTRAINT "user_view_templates_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "user_view_templates" ADD CONSTRAINT "user_view_templates_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_benefits" ADD CONSTRAINT "employee_benefits_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_statutories" ADD CONSTRAINT "employee_statutories_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "employee_allowences" ADD CONSTRAINT "employee_allowences_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_allowences" ADD CONSTRAINT "employee_allowences_allowance_id_fkey" FOREIGN KEY ("allowance_id") REFERENCES "allowances"("allowance_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_weekly_holidays" ADD CONSTRAINT "employee_weekly_holidays_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_pay_and_kyc" ADD CONSTRAINT "employee_pay_and_kyc_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
