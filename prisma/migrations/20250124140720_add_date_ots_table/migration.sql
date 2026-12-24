/*
  Warnings:

  - Added the required column `date` to the `ots` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ots" ADD COLUMN     "date" DATE NOT NULL;
