-- AlterTable
ALTER TABLE "bank_holidays" ALTER COLUMN "holiday_date" DROP DEFAULT,
ALTER COLUMN "holiday_date" SET DATA TYPE DATE;
