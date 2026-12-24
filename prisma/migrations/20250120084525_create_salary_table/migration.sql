-- AlterTable
ALTER TABLE "loans" ADD COLUMN     "loan_deduction_date" DATE;

-- CreateTable
CREATE TABLE "salary" (
    "salary_id" SERIAL NOT NULL,
    "employee_code" TEXT,
    "employee_name" TEXT,
    "month" INTEGER,
    "year" INTEGER,
    "month_days" INTEGER,
    "payable_days" INTEGER,
    "ncp_days" INTEGER,
    "basic_salary" DOUBLE PRECISION,
    "payable_basic_salary" DOUBLE PRECISION,
    "allowance" JSONB,
    "ot_hour" DOUBLE PRECISION,
    "ot_rate" DOUBLE PRECISION,
    "ot_amount" DOUBLE PRECISION,
    "labour_welfare" DOUBLE PRECISION,
    "gross_salary" DOUBLE PRECISION,
    "epf_wages" DOUBLE PRECISION,
    "esi_wages" DOUBLE PRECISION,
    "epf_amount" DOUBLE PRECISION,
    "esi_amount" DOUBLE PRECISION,
    "pTaxAmount" DOUBLE PRECISION,
    "tds" DOUBLE PRECISION,
    "loan_advance" DOUBLE PRECISION,
    "total_deduction" DOUBLE PRECISION,
    "payable_salary" DOUBLE PRECISION,
    "bonus_amount" DOUBLE PRECISION,
    "incentive_amount" DOUBLE PRECISION,
    "advance_amount" DOUBLE PRECISION,
    "canteen" DOUBLE PRECISION,
    "epf_arrear" DOUBLE PRECISION,
    "esic_arrear" DOUBLE PRECISION,
    "gross_arrear" DOUBLE PRECISION,
    "any_other_amt" DOUBLE PRECISION,
    "any_other_deduction" DOUBLE PRECISION,
    "CTC_salary" DOUBLE PRECISION,
    "ee_epf_amount" DOUBLE PRECISION,
    "ee_esi_amount" DOUBLE PRECISION,
    "employee_id" INTEGER NOT NULL,
    "org_id" INTEGER NOT NULL,
    "monthly_attendance_id" INTEGER NOT NULL,
    "is_approve" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "salary_pkey" PRIMARY KEY ("salary_id")
);

-- CreateIndex
CREATE INDEX "salary_org_id_idx" ON "salary"("org_id");

-- CreateIndex
CREATE INDEX "salary_employee_id_idx" ON "salary"("employee_id");

-- CreateIndex
CREATE INDEX "salary_monthly_attendance_id_idx" ON "salary"("monthly_attendance_id");

-- AddForeignKey
ALTER TABLE "salary" ADD CONSTRAINT "salary_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salary" ADD CONSTRAINT "salary_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "salary" ADD CONSTRAINT "salary_monthly_attendance_id_fkey" FOREIGN KEY ("monthly_attendance_id") REFERENCES "monthly_attendance"("monthly_attendance_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
