/*
  Warnings:

  - Added the required column `is_approve` to the `ots` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ots" ADD COLUMN     "is_approve" BOOLEAN NOT NULL;
