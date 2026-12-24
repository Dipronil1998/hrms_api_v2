/*
  Warnings:

  - Added the required column `ot_hours` to the `monthly_attendance` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "monthly_attendance" DROP COLUMN "ot_hours",
ADD COLUMN     "ot_hours" INTEGER NOT NULL;
