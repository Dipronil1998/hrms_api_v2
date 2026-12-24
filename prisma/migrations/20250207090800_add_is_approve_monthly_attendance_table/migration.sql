/*
  Warnings:

  - Added the required column `is_approve` to the `monthly_attendance` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "monthly_attendance" ADD COLUMN     "is_approve" BOOLEAN NOT NULL;
