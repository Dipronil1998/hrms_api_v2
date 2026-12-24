/*
  Warnings:

  - You are about to drop the column `noticeDays` on the `org_benefit` table. All the data in the column will be lost.
  - Added the required column `state_id` to the `esi` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "esi" ADD COLUMN     "state_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "org_benefit" DROP COLUMN "noticeDays";

-- AddForeignKey
ALTER TABLE "esi" ADD CONSTRAINT "esi_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
