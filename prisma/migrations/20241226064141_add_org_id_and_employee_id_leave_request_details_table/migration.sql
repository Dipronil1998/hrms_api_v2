-- AlterTable
ALTER TABLE "leave_request_details" ADD COLUMN     "employee_id" INTEGER,
ADD COLUMN     "org_id" INTEGER;

-- AddForeignKey
ALTER TABLE "leave_request_details" ADD CONSTRAINT "leave_request_details_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_request_details" ADD CONSTRAINT "leave_request_details_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
