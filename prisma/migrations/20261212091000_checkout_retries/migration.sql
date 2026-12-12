-- Existing orders have no checkout key. Only new manual checkouts reserve one.
ALTER TABLE "Order"
  ADD COLUMN "checkoutKeyHash" TEXT,
  ADD COLUMN "checkoutRequestHash" TEXT;

CREATE UNIQUE INDEX "Order_checkoutKeyHash_key" ON "Order"("checkoutKeyHash");
