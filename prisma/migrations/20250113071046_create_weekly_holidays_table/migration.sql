-- CreateTable
CREATE TABLE "weekly_holidays" (
    "weekly_holiday_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "days" INTEGER,
    "org_id" INTEGER,
    "repeat" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "weekly_holidays_pkey" PRIMARY KEY ("weekly_holiday_id")
);

-- CreateIndex
CREATE INDEX "idx_weekly_employee_id" ON "weekly_holidays"("employee_id");

-- CreateIndex
CREATE INDEX "idx_weekly_org_id" ON "weekly_holidays"("org_id");

-- AddForeignKey
ALTER TABLE "weekly_holidays" ADD CONSTRAINT "weekly_holidays_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "weekly_holidays" ADD CONSTRAINT "weekly_holidays_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET NULL ON UPDATE CASCADE;
