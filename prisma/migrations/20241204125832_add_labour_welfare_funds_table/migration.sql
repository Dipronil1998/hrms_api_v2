-- CreateTable
CREATE TABLE "labour_welfare_funds" (
    "labour_welfare_fund_id" SERIAL NOT NULL,
    "state_id" INTEGER NOT NULL,
    "employee_contribution" DOUBLE PRECISION NOT NULL,
    "employer_contribution" DOUBLE PRECISION NOT NULL,
    "deduction_type" TEXT NOT NULL,
    "first_deduction_month" TEXT NOT NULL,
    "second_deduction_month" TEXT,

    CONSTRAINT "labour_welfare_funds_pkey" PRIMARY KEY ("labour_welfare_fund_id")
);

-- CreateIndex
CREATE INDEX "idx_labour_welfare_funds_labour_welfare_fund_id" ON "labour_welfare_funds"("state_id");

-- AddForeignKey
ALTER TABLE "labour_welfare_funds" ADD CONSTRAINT "labour_welfare_funds_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "indian_states"("state_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
