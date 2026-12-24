-- AlterTable
ALTER TABLE "kyc_additional_info" ADD COLUMN     "status" TEXT;

-- AddForeignKey
ALTER TABLE "ptaxs" ADD CONSTRAINT "ptaxs_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
