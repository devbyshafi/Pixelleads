-- CreateEnum
CREATE TYPE "OrderItemType" AS ENUM ('DATASET', 'CUSTOM_DATABASE');

-- CreateEnum
CREATE TYPE "ManualPaymentReviewStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- AlterTable
ALTER TABLE "OrderItem"
  ADD COLUMN "type" "OrderItemType" NOT NULL DEFAULT 'DATASET',
  ADD COLUMN "description" TEXT,
  ADD COLUMN "metadata" JSONB,
  ALTER COLUMN "datasetId" DROP NOT NULL,
  ALTER COLUMN "datasetVersionId" DROP NOT NULL;

-- Rebuild dataset relations so custom order items can exist without a dataset.
ALTER TABLE "OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_datasetId_fkey";
ALTER TABLE "OrderItem" DROP CONSTRAINT IF EXISTS "OrderItem_datasetVersionId_fkey";

ALTER TABLE "OrderItem"
  ADD CONSTRAINT "OrderItem_datasetId_fkey"
  FOREIGN KEY ("datasetId") REFERENCES "Dataset"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "OrderItem"
  ADD CONSTRAINT "OrderItem_datasetVersionId_fkey"
  FOREIGN KEY ("datasetVersionId") REFERENCES "DatasetVersion"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- CreateTable
CREATE TABLE "CryptoPaymentMethod" (
  "id" UUID NOT NULL,
  "code" TEXT NOT NULL,
  "label" TEXT NOT NULL,
  "coin" TEXT NOT NULL,
  "network" TEXT NOT NULL,
  "walletAddress" TEXT NOT NULL,
  "qrFileId" UUID,
  "qrImageUrl" TEXT,
  "instructions" TEXT,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isEnabled" BOOLEAN NOT NULL DEFAULT true,
  "createdById" UUID,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "CryptoPaymentMethod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ManualPaymentSubmission" (
  "id" UUID NOT NULL,
  "orderId" UUID NOT NULL,
  "paymentId" UUID NOT NULL,
  "userId" UUID,
  "cryptoMethodId" UUID,
  "proofFileId" UUID NOT NULL,
  "reviewStatus" "ManualPaymentReviewStatus" NOT NULL DEFAULT 'PENDING',
  "contactName" TEXT NOT NULL,
  "contactEmail" TEXT NOT NULL,
  "company" TEXT,
  "orderKind" "OrderItemType" NOT NULL,
  "requirements" TEXT NOT NULL,
  "targetRegion" TEXT,
  "targetIndustry" TEXT,
  "desiredFormat" TEXT,
  "extraNotes" TEXT,
  "transactionHash" TEXT,
  "coin" TEXT NOT NULL,
  "network" TEXT NOT NULL,
  "walletAddress" TEXT NOT NULL,
  "amount" DECIMAL(10,2) NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'USD',
  "adminNote" TEXT,
  "reviewedById" UUID,
  "reviewedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "ManualPaymentSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CryptoPaymentMethod_code_key" ON "CryptoPaymentMethod"("code");

-- CreateIndex
CREATE INDEX "CryptoPaymentMethod_isEnabled_sortOrder_idx" ON "CryptoPaymentMethod"("isEnabled", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "ManualPaymentSubmission_orderId_key" ON "ManualPaymentSubmission"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "ManualPaymentSubmission_paymentId_key" ON "ManualPaymentSubmission"("paymentId");

-- CreateIndex
CREATE INDEX "ManualPaymentSubmission_reviewStatus_createdAt_idx" ON "ManualPaymentSubmission"("reviewStatus", "createdAt");

-- CreateIndex
CREATE INDEX "ManualPaymentSubmission_contactEmail_createdAt_idx" ON "ManualPaymentSubmission"("contactEmail", "createdAt");

-- CreateIndex
CREATE INDEX "OrderItem_type_idx" ON "OrderItem"("type");

-- AddForeignKey
ALTER TABLE "CryptoPaymentMethod"
  ADD CONSTRAINT "CryptoPaymentMethod_createdById_fkey"
  FOREIGN KEY ("createdById") REFERENCES "User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CryptoPaymentMethod"
  ADD CONSTRAINT "CryptoPaymentMethod_qrFileId_fkey"
  FOREIGN KEY ("qrFileId") REFERENCES "StoredFile"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_orderId_fkey"
  FOREIGN KEY ("orderId") REFERENCES "Order"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_paymentId_fkey"
  FOREIGN KEY ("paymentId") REFERENCES "Payment"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_cryptoMethodId_fkey"
  FOREIGN KEY ("cryptoMethodId") REFERENCES "CryptoPaymentMethod"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_proofFileId_fkey"
  FOREIGN KEY ("proofFileId") REFERENCES "StoredFile"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ManualPaymentSubmission"
  ADD CONSTRAINT "ManualPaymentSubmission_reviewedById_fkey"
  FOREIGN KEY ("reviewedById") REFERENCES "User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
