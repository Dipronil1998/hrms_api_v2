-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("dept_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
