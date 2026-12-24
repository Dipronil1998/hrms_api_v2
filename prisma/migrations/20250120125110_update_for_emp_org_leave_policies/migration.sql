/*
  Warnings:

  - You are about to drop the column `for_emps` on the `org_leave_policies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "org_leave_policies" DROP COLUMN "for_emps",
ADD COLUMN     "for_emp" "enum_org_leave_policies_for_emp";
