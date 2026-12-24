-- CreateEnum
CREATE TYPE "enum_org_leave_policies_for_emp" AS ENUM ('full_time', 'part_time', 'probationary', 'contractual');

-- AlterTable
ALTER TABLE "org_leave_policies" ADD COLUMN     "for_emp" "enum_org_leave_policies_for_emp";
