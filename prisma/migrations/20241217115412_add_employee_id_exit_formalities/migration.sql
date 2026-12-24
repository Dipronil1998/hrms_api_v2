-- AlterTable
ALTER TABLE "exit_formalities" ADD COLUMN     "employee_id" INTEGER;

-- AddForeignKey
ALTER TABLE "exit_formalities" ADD CONSTRAINT "exit_formalities_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
