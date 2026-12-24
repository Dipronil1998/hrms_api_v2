-- AddForeignKey
ALTER TABLE "org_leave_policies" ADD CONSTRAINT "org_leave_policies_leave_type_fkey" FOREIGN KEY ("leave_type") REFERENCES "leave_types"("leave_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
