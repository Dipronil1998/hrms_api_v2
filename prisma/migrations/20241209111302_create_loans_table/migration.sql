-- CreateTable
CREATE TABLE "loans" (
    "loan_id" SERIAL NOT NULL,
    "org_id" INTEGER,
    "employee_id" INTEGER NOT NULL,
    "gross_salary" DOUBLE PRECISION,
    "loan_amount" DOUBLE PRECISION,
    "deduction_type" TEXT,
    "tenure" TEXT,
    "monthly_deduction" DOUBLE PRECISION,
    "loan_issue_date" DATE,

    CONSTRAINT "loans_pkey" PRIMARY KEY ("loan_id")
);

-- CreateIndex
CREATE INDEX "idx_loans_loan_id" ON "loans"("loan_id");

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
