-- DropIndex
DROP INDEX "gratuities_gratuity_act_no_key";

-- AlterTable
ALTER TABLE "gratuities" ALTER COLUMN "gratuity_act_no" DROP NOT NULL,
ALTER COLUMN "gratuity_act_no" SET DATA TYPE TEXT;
