/*
  Warnings:

  - You are about to drop the column `kyc_additional_info` on the `employee_pay_and_kyc` table. All the data in the column will be lost.
  - You are about to drop the column `kyc_additional_info` on the `employee_statutories` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "employee_pay_and_kyc" DROP COLUMN "kyc_additional_info";

-- AlterTable
ALTER TABLE "employee_statutories" DROP COLUMN "kyc_additional_info";

-- CreateTable
CREATE TABLE "kyc_additional_info" (
    "kyc_id" SERIAL NOT NULL,
    "employee_id" INTEGER,
    "employee_statutory_id" INTEGER,
    "employee_pay_and_kyc_id" INTEGER,
    "document_type" TEXT,
    "document_number" TEXT,
    "attachment" TEXT,

    CONSTRAINT "kyc_additional_info_pkey" PRIMARY KEY ("kyc_id")
);

-- CreateIndex
CREATE INDEX "kyc_additional_info_kyc_id_idx" ON "kyc_additional_info"("kyc_id");

-- AddForeignKey
ALTER TABLE "kyc_additional_info" ADD CONSTRAINT "kyc_additional_info_employee_pay_and_kyc_id_fkey" FOREIGN KEY ("employee_pay_and_kyc_id") REFERENCES "employee_pay_and_kyc"("employee_pay_and_kyc_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "kyc_additional_info" ADD CONSTRAINT "kyc_additional_info_employee_statutory_id_fkey" FOREIGN KEY ("employee_statutory_id") REFERENCES "employee_statutories"("employee_statutory_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
