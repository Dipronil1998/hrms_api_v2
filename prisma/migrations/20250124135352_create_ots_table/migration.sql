-- CreateTable
CREATE TABLE "ots" (
    "ot_id" SERIAL NOT NULL,
    "org_id" INTEGER NOT NULL,
    "employee_id" INTEGER NOT NULL,
    "hour" INTEGER,
    "minute" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ots_pkey" PRIMARY KEY ("ot_id")
);

-- CreateIndex
CREATE INDEX "ots_ot_id_idx" ON "ots"("ot_id");

-- CreateIndex
CREATE INDEX "ots_employee_id_org_id_idx" ON "ots"("employee_id", "org_id");

-- AddForeignKey
ALTER TABLE "ots" ADD CONSTRAINT "ots_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("employee_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ots" ADD CONSTRAINT "ots_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("org_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
