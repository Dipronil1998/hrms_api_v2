-- AlterTable
ALTER TABLE "employee_benefits" ALTER COLUMN "basic_percentage" DROP NOT NULL;

-- AlterTable
ALTER TABLE "employee_weekly_holidays" ADD COLUMN     "repeat" TEXT;

-- CreateTable
CREATE TABLE "org_weekly_holidays" (
    "org_weekly_holiday_id" SERIAL NOT NULL,
    "sunday" BOOLEAN NOT NULL,
    "monday" BOOLEAN NOT NULL,
    "tuesday" BOOLEAN NOT NULL,
    "wednesday" BOOLEAN NOT NULL,
    "thursday" BOOLEAN NOT NULL,
    "friday" BOOLEAN NOT NULL,
    "saturday" BOOLEAN NOT NULL,
    "is_payable" BOOLEAN NOT NULL,
    "repeat" TEXT,
    "org_id" INTEGER,

    CONSTRAINT "org_weekly_holidays_pkey" PRIMARY KEY ("org_weekly_holiday_id")
);

-- CreateIndex
CREATE INDEX "idx_org_weekly_org_id" ON "org_weekly_holidays"("org_id");

-- AddForeignKey
ALTER TABLE "org_weekly_holidays" ADD CONSTRAINT "org_weekly_holidays_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE SET NULL ON UPDATE CASCADE;
