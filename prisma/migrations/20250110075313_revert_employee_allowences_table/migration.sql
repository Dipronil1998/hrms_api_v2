/*
  Warnings:

  - You are about to drop the column `pay_for` on the `employee_allowences` table. All the data in the column will be lost.
  - Added the required column `no_work_no_pay` to the `employee_allowences` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "employee_allowences" DROP COLUMN "pay_for",
ADD COLUMN     "no_work_no_pay" BOOLEAN NOT NULL;
