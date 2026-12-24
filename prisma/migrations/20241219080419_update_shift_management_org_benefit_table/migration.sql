/*
  Warnings:

  - The `shiftManagement` column on the `org_benefit` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "org_benefit" DROP COLUMN "shiftManagement",
ADD COLUMN     "shiftManagement" BOOLEAN NOT NULL DEFAULT true;
