-- CreateTable
CREATE TABLE "monthly_attendance" (
    "monthly_attendance_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "month" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "month_days" INTEGER NOT NULL,
    "declared_holiday" INTEGER NOT NULL,
    "total_weekly_off" INTEGER NOT NULL,
    "scopeOfWorkDays" INTEGER NOT NULL,
    "ncp_days" INTEGER NOT NULL,
    "total_payable_leave" INTEGER NOT NULL,
    "payable_days" INTEGER NOT NULL,
    "present_days" INTEGER NOT NULL,
    "ot_hours" INTEGER NOT NULL,

    CONSTRAINT "monthly_attendance_pkey" PRIMARY KEY ("monthly_attendance_id")
);

-- CreateIndex
CREATE INDEX "idx_monthly_attendance_monthly_attendance_id" ON "monthly_attendance"("monthly_attendance_id");

-- AddForeignKey
ALTER TABLE "monthly_attendance" ADD CONSTRAINT "monthly_attendance_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "monthly_attendance" ADD CONSTRAINT "monthly_attendance_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
