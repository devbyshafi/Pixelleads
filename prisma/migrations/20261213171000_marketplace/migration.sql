BEGIN;
-- AlterTable
ALTER TABLE "Dataset" ADD COLUMN     "audience" TEXT,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "displayName" TEXT,
ADD COLUMN     "featuredRank" INTEGER,
ADD COLUMN     "industry" TEXT,
ADD COLUMN     "pricingGroup" TEXT,
ADD COLUMN     "verifiedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "SupportThread" ADD COLUMN     "assignedToId" UUID,
ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'CONTACT',
ADD COLUMN     "contactEmail" TEXT,
ADD COLUMN     "contactName" TEXT,
ADD COLUMN     "orderReference" TEXT,
ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "NewsletterSignup" ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'homepage',
ADD COLUMN     "unsubscribedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "DatasetReview" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "datasetId" UUID NOT NULL,
    "rating" INTEGER NOT NULL,
    "body" TEXT NOT NULL,
    "approved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DatasetReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteIncident" (
    "key" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,
    "lastSeen" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteIncident_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "PricingTier" (
    "group" TEXT NOT NULL,
    "quantities" INTEGER[],
    "amountCents" INTEGER[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PricingTier_pkey" PRIMARY KEY ("group")
);

-- CreateTable
CREATE TABLE "NewsletterCampaign" (
    "id" UUID NOT NULL,
    "subject" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "queuedAt" TIMESTAMP(3),
    "recipientCount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "NewsletterCampaign_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DatasetReview_datasetId_approved_idx" ON "DatasetReview"("datasetId", "approved");

-- CreateIndex
CREATE UNIQUE INDEX "DatasetReview_userId_datasetId_key" ON "DatasetReview"("userId", "datasetId");

-- CreateIndex
CREATE UNIQUE INDEX "Dataset_featuredRank_key" ON "Dataset"("featuredRank");

-- AddForeignKey
ALTER TABLE "DatasetReview" ADD CONSTRAINT "DatasetReview_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DatasetReview" ADD CONSTRAINT "DatasetReview_datasetId_fkey" FOREIGN KEY ("datasetId") REFERENCES "Dataset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dataset" ADD CONSTRAINT "Dataset_pricingGroup_fkey" FOREIGN KEY ("pricingGroup") REFERENCES "PricingTier"("group") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "DatasetReview" ADD CONSTRAINT "DatasetReview_rating" CHECK ("rating" BETWEEN 1 AND 5);
ALTER TABLE "Dataset" ADD CONSTRAINT "Dataset_featured_slot" CHECK ("featuredRank" BETWEEN 1 AND 6);
INSERT INTO "PricingTier" ("group", "quantities", "amountCents", "updatedAt")
VALUES ('Standard', ARRAY[25000,100000,250000], ARRAY[7500,30000,75000], now()),
       ('Professional', ARRAY[10000,50000,100000], ARRAY[3000,15000,30000], now()),
       ('Premium', ARRAY[1000,5000,10000], ARRAY[20000,100000,200000], now());

-- Freeze the previous price classification independently of future edits to titles and search labels.
UPDATE "Dataset" SET "pricingGroup" = CASE
  WHEN lower("title") ~ '(^|[^a-z0-9])(bank|finance|crypto|coinbase|bitcoin|ethereum|blockchain|binance|usdt|btc)($|[^a-z0-9])'
    OR EXISTS (SELECT FROM unnest("tags") t WHERE lower(t) IN ('crypto','cryptocurrency','digital-assets','banking','finance','financial')) THEN 'Premium'
  WHEN lower("title") ~ '(b2b|founder|ceo)' OR EXISTS (SELECT FROM unnest("tags") t WHERE lower(t) = 'b2b') THEN 'Professional'
  ELSE 'Standard' END;
COMMIT;
