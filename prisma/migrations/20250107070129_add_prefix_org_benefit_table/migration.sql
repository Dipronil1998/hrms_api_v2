/*
  Warnings:

  - The `leave_staging` column on the `org_benefit` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "org_benefit" ADD COLUMN     "prefix" TEXT,
DROP COLUMN "leave_staging",
ADD COLUMN     "leave_staging" BOOLEAN;
