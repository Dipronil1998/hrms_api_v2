-- AlterTable
ALTER TABLE "employee_allowences" ADD COLUMN     "org_id" INTEGER;

-- AlterTable
ALTER TABLE "employee_benefits" ADD COLUMN     "org_id" INTEGER;

-- AlterTable
ALTER TABLE "employee_weekly_holidays" ADD COLUMN     "org_id" INTEGER;

-- AddForeignKey
ALTER TABLE "employee_allowences" ADD CONSTRAINT "employee_allowences_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_benefits" ADD CONSTRAINT "employee_benefits_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_weekly_holidays" ADD CONSTRAINT "employee_weekly_holidays_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET NULL ON UPDATE CASCADE;
