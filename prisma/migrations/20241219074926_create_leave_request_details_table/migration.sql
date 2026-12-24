-- CreateTable
CREATE TABLE "leave_request_details" (
    "request_detail_id" SERIAL NOT NULL,
    "request_id" INTEGER,
    "leave_type_id" INTEGER,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leave_request_details_pkey" PRIMARY KEY ("request_detail_id")
);

-- CreateIndex
CREATE INDEX "idx_leave_request_details_request_detail_id" ON "leave_request_details"("request_detail_id");

-- AddForeignKey
ALTER TABLE "leave_request_details" ADD CONSTRAINT "leave_request_details_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "leave_requests"("request_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "leave_request_details" ADD CONSTRAINT "leave_request_details_leave_type_id_fkey" FOREIGN KEY ("leave_type_id") REFERENCES "leave_types"("leave_type_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
