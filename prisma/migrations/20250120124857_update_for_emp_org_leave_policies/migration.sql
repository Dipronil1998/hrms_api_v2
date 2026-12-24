/*
  Warnings:

  - You are about to drop the column `for_emp` on the `org_leave_policies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "org_leave_policies" DROP COLUMN "for_emp",
ADD COLUMN     "for_emps" "enum_org_leave_policies_for_emp";
