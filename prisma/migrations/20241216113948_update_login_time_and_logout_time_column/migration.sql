-- AlterTable
ALTER TABLE "org_benefit" ADD COLUMN     "leave_type" TEXT,
ALTER COLUMN "loginTime" SET DATA TYPE TEXT,
ALTER COLUMN "logoutTime" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "organizations" ALTER COLUMN "status" SET DEFAULT 'pending';
