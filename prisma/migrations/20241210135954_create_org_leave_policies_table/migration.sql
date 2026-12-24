-- CreateEnum
CREATE TYPE "enum_org_leave_policies_unuse_leave" AS ENUM ('carried_forward', 'forfeited');

-- CreateEnum
CREATE TYPE "enum_org_leave_policies_leave_frequency" AS ENUM ('monthly', 'annual');

-- CreateTable
CREATE TABLE "org_leave_policies" (
    "leave_policy_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "leave_type" INTEGER NOT NULL,
    "leave_days" INTEGER NOT NULL,
    "leave_frequency" "enum_org_leave_policies_leave_frequency" NOT NULL,
    "unuse_leave" "enum_org_leave_policies_unuse_leave" NOT NULL,
    "cf_limit" INTEGER,

    CONSTRAINT "org_leave_policies_pkey" PRIMARY KEY ("leave_policy_id")
);

-- CreateIndex
CREATE INDEX "idx_org_leave_policies_leave_policy_id" ON "org_leave_policies"("leave_policy_id");

-- AddForeignKey
ALTER TABLE "org_leave_policies" ADD CONSTRAINT "org_leave_policies_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
