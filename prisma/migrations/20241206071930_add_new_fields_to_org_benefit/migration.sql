-- AlterTable
ALTER TABLE "org_benefit" ADD COLUMN     "breakTime" INTEGER,
ADD COLUMN     "employmentType" TEXT[],
ADD COLUMN     "isNoticePeriod" BOOLEAN,
ADD COLUMN     "isProvisionPeriod" BOOLEAN,
ADD COLUMN     "loginTime" TIMESTAMP(3),
ADD COLUMN     "logoutTime" TIMESTAMP(3),
ADD COLUMN     "provisionDays" INTEGER,
ADD COLUMN     "shiftManagement" TEXT[],
ADD COLUMN     "workMode" TEXT[];
