-- AlterTable
ALTER TABLE "leave_balances" ADD COLUMN     "org_id" INTEGER;

-- AddForeignKey
ALTER TABLE "leave_balances" ADD CONSTRAINT "leave_balances_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
