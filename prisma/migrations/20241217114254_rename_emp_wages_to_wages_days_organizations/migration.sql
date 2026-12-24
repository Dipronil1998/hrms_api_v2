/*
  Warnings:

  - You are about to drop the column `emp_wages` on the `organizations` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "organizations" DROP COLUMN "emp_wages",
ADD COLUMN     "wages_days" INTEGER;
