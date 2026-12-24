-- AlterTable
ALTER TABLE "monthly_attendance" ALTER COLUMN "ot_hours" DROP NOT NULL,
ALTER COLUMN "ot_hours" SET DATA TYPE TEXT;
