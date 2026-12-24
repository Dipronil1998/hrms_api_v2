-- CreateTable
CREATE TABLE "exit_formalities" (
    "exit_formality_id" SERIAL NOT NULL,
    "exit_date" DATE NOT NULL,
    "settlement_date" DATE NOT NULL,
    "reason_for_exit" VARCHAR(255) NOT NULL,

    CONSTRAINT "exit_formalities_pkey" PRIMARY KEY ("exit_formality_id")
);

-- CreateIndex
CREATE INDEX "exit_formalities_exit_date_idx" ON "exit_formalities"("exit_date");
