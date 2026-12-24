/*
  Warnings:

  - You are about to drop the column `no_work_no_pay` on the `employee_allowences` table. All the data in the column will be lost.
  - Added the required column `pay_for` to the `employee_allowences` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "employee_allowences" DROP COLUMN "no_work_no_pay",
ADD COLUMN     "pay_for" TEXT NOT NULL;
