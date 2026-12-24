/*
  Warnings:

  - You are about to drop the column `leave_type_id` on the `leave_requests` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "leave_requests" DROP CONSTRAINT "leave_requests_leave_type_id_fkey";

-- AlterTable
ALTER TABLE "leave_requests" DROP COLUMN "leave_type_id";
