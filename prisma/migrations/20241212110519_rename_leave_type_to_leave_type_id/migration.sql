/*
  Warnings:

  - You are about to drop the column `leave_type` on the `org_leave_policies` table. All the data in the column will be lost.
  - Added the required column `leave_type_id` to the `org_leave_policies` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "org_leave_policies" DROP CONSTRAINT "org_leave_policies_leave_type_fkey";

-- AlterTable
ALTER TABLE "org_leave_policies" DROP COLUMN "leave_type",
ADD COLUMN     "leave_type_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "org_leave_policies" ADD CONSTRAINT "org_leave_policies_leave_type_id_fkey" FOREIGN KEY ("leave_type_id") REFERENCES "leave_types"("leave_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
