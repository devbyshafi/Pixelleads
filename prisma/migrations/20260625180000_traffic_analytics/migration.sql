CREATE TYPE "TrafficEventType" AS ENUM ('PAGE_VIEW', 'HEARTBEAT', 'IDENTIFY');

CREATE TABLE "TrafficVisitor" (
    "id" UUID NOT NULL,
    "visitorKey" TEXT NOT NULL,
    "userId" UUID,
    "email" TEXT,
    "name" TEXT,
    "company" TEXT,
    "firstSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "firstPath" TEXT,
    "lastPath" TEXT,
    "firstReferrer" TEXT,
    "lastReferrer" TEXT,
    "source" TEXT,
    "medium" TEXT,
    "campaign" TEXT,
    "deviceType" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "country" TEXT,
    "ipHash" TEXT,
    "userAgentHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TrafficVisitor_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "TrafficSession" (
    "id" UUID NOT NULL,
    "sessionKey" TEXT NOT NULL,
    "visitorId" UUID NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "entryPath" TEXT,
    "exitPath" TEXT,
    "referrer" TEXT,
    "source" TEXT,
    "medium" TEXT,
    "campaign" TEXT,
    "deviceType" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "country" TEXT,
    "ipHash" TEXT,
    "pageViewCount" INTEGER NOT NULL DEFAULT 0,
    "eventCount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "TrafficSession_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "TrafficEvent" (
    "id" UUID NOT NULL,
    "visitorId" UUID NOT NULL,
    "sessionId" UUID NOT NULL,
    "type" "TrafficEventType" NOT NULL,
    "path" TEXT,
    "title" TEXT,
    "referrer" TEXT,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,

    CONSTRAINT "TrafficEvent_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "TrafficVisitor_visitorKey_key" ON "TrafficVisitor"("visitorKey");
CREATE INDEX "TrafficVisitor_lastSeenAt_idx" ON "TrafficVisitor"("lastSeenAt");
CREATE INDEX "TrafficVisitor_email_idx" ON "TrafficVisitor"("email");
CREATE INDEX "TrafficVisitor_userId_idx" ON "TrafficVisitor"("userId");

CREATE UNIQUE INDEX "TrafficSession_sessionKey_key" ON "TrafficSession"("sessionKey");
CREATE INDEX "TrafficSession_visitorId_lastSeenAt_idx" ON "TrafficSession"("visitorId", "lastSeenAt");
CREATE INDEX "TrafficSession_lastSeenAt_idx" ON "TrafficSession"("lastSeenAt");

CREATE INDEX "TrafficEvent_type_occurredAt_idx" ON "TrafficEvent"("type", "occurredAt");
CREATE INDEX "TrafficEvent_path_occurredAt_idx" ON "TrafficEvent"("path", "occurredAt");
CREATE INDEX "TrafficEvent_visitorId_occurredAt_idx" ON "TrafficEvent"("visitorId", "occurredAt");
CREATE INDEX "TrafficEvent_sessionId_occurredAt_idx" ON "TrafficEvent"("sessionId", "occurredAt");

ALTER TABLE "TrafficVisitor" ADD CONSTRAINT "TrafficVisitor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "TrafficSession" ADD CONSTRAINT "TrafficSession_visitorId_fkey" FOREIGN KEY ("visitorId") REFERENCES "TrafficVisitor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "TrafficEvent" ADD CONSTRAINT "TrafficEvent_visitorId_fkey" FOREIGN KEY ("visitorId") REFERENCES "TrafficVisitor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "TrafficEvent" ADD CONSTRAINT "TrafficEvent_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "TrafficSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
