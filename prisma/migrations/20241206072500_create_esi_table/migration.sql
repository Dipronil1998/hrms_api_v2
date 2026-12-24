-- CreateTable
CREATE TABLE "esi" (
    "esi_id" SERIAL NOT NULL,
    "employee_contribution" DECIMAL(5,2),
    "employer_contribution" DECIMAL(5,2),
    "decuction_cycle" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "esi_pkey" PRIMARY KEY ("esi_id")
);

-- CreateIndex
CREATE INDEX "idx_esi_esi_id" ON "esi"("esi_id");
