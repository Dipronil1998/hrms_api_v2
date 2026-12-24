-- DropForeignKey
ALTER TABLE "employee_weekly_holidays" DROP CONSTRAINT "employee_weekly_holidays_employee_id_fkey";

-- AlterTable
ALTER TABLE "employee_weekly_holidays" ALTER COLUMN "employee_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "employee_weekly_holidays" ADD CONSTRAINT "employee_weekly_holidays_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE SET NULL ON UPDATE CASCADE;
