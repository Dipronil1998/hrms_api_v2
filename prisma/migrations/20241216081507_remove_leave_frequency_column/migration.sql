/*
  Warnings:

  - You are about to drop the column `leave_frequency` on the `org_leave_policies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "org_leave_policies" DROP COLUMN "leave_frequency";

-- DropEnum
DROP TYPE "enum_org_leave_policies_leave_frequency";
