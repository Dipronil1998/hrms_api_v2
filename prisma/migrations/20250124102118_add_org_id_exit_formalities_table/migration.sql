/*
  Warnings:

  - Added the required column `org_id` to the `exit_formalities` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "exit_formalities" ADD COLUMN     "org_id" INTEGER NOT NULL;
