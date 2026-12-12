import crypto from "node:crypto";

import { appEnv } from "../env.mjs";
import prisma from "../prisma.mjs";

export const TRAFFIC_VISITOR_COOKIE = "pixelleads_vid";
export const TRAFFIC_SESSION_KEY_HEADER = "x-pixelleads-session";
export const LIVE_VISITOR_WINDOW_MS = 2 * 60 * 1000;

const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const SAFE_EVENT_TYPES = new Set(["PAGE_VIEW", "HEARTBEAT", "IDENTIFY"]);
const BOT_PATTERN = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegrambot|linkedinbot|twitterbot|pingdom|uptime|monitor/i;
let trafficStorageReadyCache = null;

function trafficModelsReady(client = prisma) {
  return Boolean(client?.trafficVisitor && client?.trafficSession && client?.trafficEvent);
}

async function trafficStorageReady() {
  if (!trafficModelsReady()) {
    return false;
  }

  if (trafficStorageReadyCache !== null) {
    return trafficStorageReadyCache;
  }

  try {
    const rows = await prisma.$queryRaw`
      SELECT COUNT(*)::int AS count
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name IN ('TrafficVisitor', 'TrafficSession', 'TrafficEvent')
    `;
    trafficStorageReadyCache = Number(rows?.[0]?.count || 0) === 3;
    return trafficStorageReadyCache;
  } catch {
    trafficStorageReadyCache = false;
    return false;
  }
}

function isTrafficStorageError(error) {
  return ["P2021", "P2022", "P2023"].includes(error?.code) || /Traffic(Visitor|Session|Event)/i.test(error?.message || "");
}

function emptyTrafficSummary() {
  return {
    metrics: {
      liveVisitors: 0,
      visitorsToday: 0,
      pageViewsToday: 0,
      knownEmailRate: 0,
    },
    activitySeries: buildHourlySeries([]),
    topPages: [],
    topReferrers: [],
    recentVisitors: [],
  };
}

function nowUtc() {
  return new Date();
}

function clampText(value, max = 500) {
  const text = String(value || "").trim();
  return text ? text.slice(0, max) : null;
}

function normalizeEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  return /\S+@\S+\.\S+/.test(email) ? email.slice(0, 254) : null;
}

function normalizeEventType(value) {
  const type = String(value || "PAGE_VIEW").trim().toUpperCase();
  return SAFE_EVENT_TYPES.has(type) ? type : "PAGE_VIEW";
}

function normalizePath(value) {
  const path = String(value || "/").trim() || "/";
  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      return `${url.pathname}${url.search}`.slice(0, 1000) || "/";
    } catch {
      return "/";
    }
  }
  return path.startsWith("/") ? path.slice(0, 1000) : `/${path}`.slice(0, 1000);
}

function shouldIgnorePath(path) {
  return path.startsWith("/admin") || path.startsWith("/api") || path.startsWith("/_next");
}

function getHeader(request, name) {
  return request.headers.get(name) || "";
}

function getIpAddress(request) {
  const forwarded = getHeader(request, "x-forwarded-for").split(",")[0]?.trim();
  return (
    getHeader(request, "cf-connecting-ip") ||
    getHeader(request, "x-real-ip") ||
    forwarded ||
    ""
  );
}

function hashValue(value) {
  if (!value) return null;
  const salt = appEnv.authSecret || process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "pixelleads-traffic";
  return crypto.createHash("sha256").update(`${salt}:${value}`).digest("hex");
}

function parseDevice(userAgent = "") {
  const ua = String(userAgent || "");
  const mobile = /mobile|iphone|ipod|android.*mobile/i.test(ua);
  const tablet = /ipad|tablet|android(?!.*mobile)/i.test(ua);
  const deviceType = tablet ? "Tablet" : mobile ? "Mobile" : "Desktop";
  const browser =
    /edg\//i.test(ua) ? "Edge" :
    /chrome|crios/i.test(ua) ? "Chrome" :
    /safari/i.test(ua) && !/chrome|crios/i.test(ua) ? "Safari" :
    /firefox|fxios/i.test(ua) ? "Firefox" :
    "Other";
  const os =
    /windows/i.test(ua) ? "Windows" :
    /iphone|ipad|ipod/i.test(ua) ? "iOS" :
    /android/i.test(ua) ? "Android" :
    /mac os|macintosh/i.test(ua) ? "macOS" :
    /linux/i.test(ua) ? "Linux" :
    "Other";

  return { deviceType, browser, os };
}

function parseCampaign(path, referrer) {
  let source = null;
  let medium = null;
  let campaign = null;
  try {
    const url = new URL(path, appEnv.appUrl);
    source = clampText(url.searchParams.get("utm_source"), 120);
    medium = clampText(url.searchParams.get("utm_medium"), 120);
    campaign = clampText(url.searchParams.get("utm_campaign"), 160);
  } catch {}

  if (!source && referrer) {
    try {
      source = new URL(referrer).hostname.replace(/^www\./, "");
      medium = "referral";
    } catch {}
  }

  return { source, medium, campaign };
}

function buildIdentity({ user, identity } = {}) {
  const email = normalizeEmail(identity?.email || user?.email);
  return {
    userId: user?.id || identity?.userId || undefined,
    email: email || undefined,
    name: clampText(identity?.name || user?.name, 160) || undefined,
    company: clampText(identity?.company || user?.company, 160) || undefined,
  };
}

function serializeVisitor(visitor) {
  const liveThreshold = new Date(Date.now() - LIVE_VISITOR_WINDOW_MS);
  return {
    id: visitor.id,
    visitorKey: visitor.visitorKey,
    shortId: visitor.visitorKey.slice(0, 8),
    label: visitor.email || visitor.name || `Anonymous visitor ${visitor.visitorKey.slice(0, 8)}`,
    userId: visitor.userId,
    email: visitor.email,
    name: visitor.name,
    company: visitor.company,
    firstSeenAt: visitor.firstSeenAt.toISOString(),
    lastSeenAt: visitor.lastSeenAt.toISOString(),
    firstPath: visitor.firstPath,
    lastPath: visitor.lastPath,
    firstReferrer: visitor.firstReferrer,
    lastReferrer: visitor.lastReferrer,
    source: visitor.source,
    medium: visitor.medium,
    campaign: visitor.campaign,
    deviceType: visitor.deviceType,
    browser: visitor.browser,
    os: visitor.os,
    country: visitor.country,
    isKnown: Boolean(visitor.email || visitor.userId),
    isLive: visitor.lastSeenAt >= liveThreshold,
    sessions: visitor._count?.sessions || 0,
    events: visitor._count?.events || 0,
  };
}

function buildHourlySeries(events) {
  const start = new Date();
  start.setUTCMinutes(0, 0, 0);
  start.setUTCHours(start.getUTCHours() - 23);
  const buckets = Array.from({ length: 24 }, (_, index) => {
    const date = new Date(start);
    date.setUTCHours(start.getUTCHours() + index);
    const key = date.toISOString().slice(0, 13);
    return {
      key,
      label: `${String(date.getUTCHours()).padStart(2, "0")}:00`,
      pageViews: 0,
      visitors: new Set(),
    };
  });
  const bucketMap = new Map(buckets.map((bucket) => [bucket.key, bucket]));

  for (const event of events) {
    const key = event.occurredAt.toISOString().slice(0, 13);
    const bucket = bucketMap.get(key);
    if (bucket) {
      bucket.pageViews += 1;
      bucket.visitors.add(event.visitorId);
    }
  }

  return buckets.map((bucket) => ({
    label: bucket.label,
    pageViews: bucket.pageViews,
    visitors: bucket.visitors.size,
  }));
}

export function getTrafficCookieOptions() {
  return {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: VISITOR_COOKIE_MAX_AGE,
  };
}

export async function collectTrafficEvent({ request, payload = {}, user = null }) {
  const eventType = normalizeEventType(payload.type);
  const path = normalizePath(payload.path);
  const userAgent = getHeader(request, "user-agent");
  const visitorKey = clampText(payload.visitorKey || request.cookies.get(TRAFFIC_VISITOR_COOKIE)?.value || crypto.randomUUID(), 120);
  const sessionKey = clampText(payload.sessionKey || getHeader(request, TRAFFIC_SESSION_KEY_HEADER) || crypto.randomUUID(), 120);

  if (!visitorKey || !sessionKey || shouldIgnorePath(path) || BOT_PATTERN.test(userAgent) || !(await trafficStorageReady())) {
    return { ignored: true, visitorKey, sessionKey };
  }

  const at = nowUtc();
  const referrer = clampText(payload.referrer || getHeader(request, "referer"), 1000);
  const title = clampText(payload.title, 220);
  const ipHash = hashValue(getIpAddress(request));
  const userAgentHash = hashValue(userAgent);
  const country = clampText(getHeader(request, "cf-ipcountry"), 10);
  const device = parseDevice(userAgent);
  const campaign = parseCampaign(path, referrer);
  const identity = buildIdentity({ user, identity: payload.identity });
  const visitorUpdate = {
    lastSeenAt: at,
    lastPath: path,
    lastReferrer: referrer,
    deviceType: device.deviceType,
    browser: device.browser,
    os: device.os,
    country,
    ipHash,
    userAgentHash,
    ...Object.fromEntries(Object.entries(campaign).filter(([, value]) => value)),
    ...Object.fromEntries(Object.entries(identity).filter(([, value]) => value)),
  };

  let result;
  try {
    result = await prisma.$transaction(async (tx) => {
      if (!trafficModelsReady(tx)) {
        return null;
      }

    const visitor = await tx.trafficVisitor.upsert({
      where: { visitorKey },
      create: {
        visitorKey,
        firstSeenAt: at,
        lastSeenAt: at,
        firstPath: path,
        lastPath: path,
        firstReferrer: referrer,
        lastReferrer: referrer,
        deviceType: device.deviceType,
        browser: device.browser,
        os: device.os,
        country,
        ipHash,
        userAgentHash,
        ...Object.fromEntries(Object.entries(campaign).filter(([, value]) => value)),
        ...Object.fromEntries(Object.entries(identity).filter(([, value]) => value)),
      },
      update: visitorUpdate,
    });

    const session = await tx.trafficSession.upsert({
      where: { sessionKey },
      create: {
        sessionKey,
        visitorId: visitor.id,
        startedAt: at,
        lastSeenAt: at,
        entryPath: path,
        exitPath: path,
        referrer,
        deviceType: device.deviceType,
        browser: device.browser,
        os: device.os,
        country,
        ipHash,
        pageViewCount: eventType === "PAGE_VIEW" ? 1 : 0,
        eventCount: 1,
        ...Object.fromEntries(Object.entries(campaign).filter(([, value]) => value)),
      },
      update: {
        lastSeenAt: at,
        exitPath: path,
        eventCount: { increment: 1 },
        pageViewCount: eventType === "PAGE_VIEW" ? { increment: 1 } : undefined,
      },
    });

    if (eventType !== "HEARTBEAT") {
      await tx.trafficEvent.create({
        data: {
          visitorId: visitor.id,
          sessionId: session.id,
          type: eventType,
          path,
          title,
          referrer,
          occurredAt: at,
          metadata: payload.metadata || undefined,
        },
      });
    }

    return { visitor, session };
    });
  } catch (error) {
    if (isTrafficStorageError(error)) {
      return { ignored: true, visitorKey, sessionKey };
    }
    throw error;
  }

  if (!result) {
    return { ignored: true, visitorKey, sessionKey };
  }

  return {
    ignored: false,
    visitorKey,
    sessionKey,
    visitorId: result.visitor.id,
  };
}

export async function identifyTrafficVisitorFromRequest(request, identity = {}) {
  const visitorKey = clampText(request.cookies.get(TRAFFIC_VISITOR_COOKIE)?.value, 120);
  return identifyTrafficVisitor(visitorKey, identity);
}

export async function identifyTrafficVisitor(visitorKeyValue, identity = {}) {
  const visitorKey = clampText(visitorKeyValue, 120);
  if (!visitorKey || !(await trafficStorageReady())) {
    return null;
  }

  const normalized = buildIdentity({ identity });
  if (!normalized.email && !normalized.userId) {
    return null;
  }

  try {
    return await prisma.trafficVisitor.upsert({
      where: { visitorKey },
      create: {
        visitorKey,
        firstSeenAt: nowUtc(),
        lastSeenAt: nowUtc(),
        ...normalized,
      },
      update: {
        lastSeenAt: nowUtc(),
        ...normalized,
      },
    });
  } catch (error) {
    if (isTrafficStorageError(error)) {
      trafficStorageReadyCache = false;
      return null;
    }
    throw error;
  }
}

export async function getTrafficSummary() {
  if (!(await trafficStorageReady())) {
    return emptyTrafficSummary();
  }

  const liveSince = new Date(Date.now() - LIVE_VISITOR_WINDOW_MS);
  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);
  const dayStart = new Date(Date.now() - 24 * 60 * 60 * 1000);

  let liveVisitors;
  let visitorsToday;
  let knownVisitorsToday;
  let pageViewsToday;
  let events24h;
  let topPages;
  let topReferrers;
  let recentVisitors;

  try {
    [
      liveVisitors,
      visitorsToday,
      knownVisitorsToday,
      pageViewsToday,
      events24h,
      topPages,
      topReferrers,
      recentVisitors,
    ] = await Promise.all([
      prisma.trafficVisitor.count({ where: { lastSeenAt: { gte: liveSince } } }),
      prisma.trafficVisitor.count({ where: { lastSeenAt: { gte: todayStart } } }),
      prisma.trafficVisitor.count({ where: { lastSeenAt: { gte: todayStart }, OR: [{ email: { not: null } }, { userId: { not: null } }] } }),
      prisma.trafficEvent.count({ where: { type: "PAGE_VIEW", occurredAt: { gte: todayStart } } }),
      prisma.trafficEvent.findMany({
        where: { type: "PAGE_VIEW", occurredAt: { gte: dayStart } },
        select: { visitorId: true, occurredAt: true },
        orderBy: { occurredAt: "asc" },
      }),
      prisma.trafficEvent.groupBy({
        by: ["path"],
        where: { type: "PAGE_VIEW", occurredAt: { gte: dayStart }, path: { not: null } },
        _count: { _all: true },
        orderBy: { _count: { path: "desc" } },
        take: 8,
      }),
      prisma.trafficEvent.groupBy({
        by: ["referrer"],
        where: { type: "PAGE_VIEW", occurredAt: { gte: dayStart }, referrer: { not: null } },
        _count: { _all: true },
        orderBy: { _count: { referrer: "desc" } },
        take: 8,
      }),
      prisma.trafficVisitor.findMany({
        orderBy: { lastSeenAt: "desc" },
        take: 10,
        include: { _count: { select: { sessions: true, events: true } } },
      }),
    ]);
  } catch (error) {
    if (isTrafficStorageError(error)) {
      trafficStorageReadyCache = false;
      return emptyTrafficSummary();
    }
    throw error;
  }

  return {
    metrics: {
      liveVisitors,
      visitorsToday,
      pageViewsToday,
      knownEmailRate: visitorsToday ? Math.round((knownVisitorsToday / visitorsToday) * 100) : 0,
    },
    activitySeries: buildHourlySeries(events24h),
    topPages: topPages.map((item) => ({ path: item.path || "/", views: item._count._all })),
    topReferrers: topReferrers
      .filter((item) => item.referrer)
      .map((item) => ({ referrer: item.referrer, views: item._count._all })),
    recentVisitors: recentVisitors.map(serializeVisitor),
  };
}

export async function getLiveTraffic() {
  if (!(await trafficStorageReady())) {
    return [];
  }

  const liveSince = new Date(Date.now() - LIVE_VISITOR_WINDOW_MS);
  let visitors;
  try {
    visitors = await prisma.trafficVisitor.findMany({
      where: { lastSeenAt: { gte: liveSince } },
      orderBy: { lastSeenAt: "desc" },
      take: 50,
      include: { _count: { select: { sessions: true, events: true } } },
    });
  } catch (error) {
    if (isTrafficStorageError(error)) {
      trafficStorageReadyCache = false;
      return [];
    }
    throw error;
  }

  return visitors.map(serializeVisitor);
}

export async function listTrafficVisitors({ search = "", page = 1, pageSize = 50 } = {}) {
  if (!(await trafficStorageReady())) {
    return {
      page: 1,
      pageSize: 50,
      total: 0,
      visitors: [],
    };
  }

  const safePage = Math.max(1, Number(page) || 1);
  const safePageSize = Math.min(100, Math.max(10, Number(pageSize) || 50));
  const term = String(search || "").trim();
  const where = term
    ? {
        OR: [
          { visitorKey: { contains: term, mode: "insensitive" } },
          { email: { contains: term, mode: "insensitive" } },
          { name: { contains: term, mode: "insensitive" } },
          { company: { contains: term, mode: "insensitive" } },
          { lastPath: { contains: term, mode: "insensitive" } },
        ],
      }
    : {};

  let total;
  let visitors;
  try {
    [total, visitors] = await Promise.all([
      prisma.trafficVisitor.count({ where }),
      prisma.trafficVisitor.findMany({
        where,
        orderBy: { lastSeenAt: "desc" },
        skip: (safePage - 1) * safePageSize,
        take: safePageSize,
        include: { _count: { select: { sessions: true, events: true } } },
      }),
    ]);
  } catch (error) {
    if (isTrafficStorageError(error)) {
      return {
        page: safePage,
        pageSize: safePageSize,
        total: 0,
        visitors: [],
      };
    }
    throw error;
  }

      trafficStorageReadyCache = false;
      return {
    page: safePage,
    pageSize: safePageSize,
    total,
    visitors: visitors.map(serializeVisitor),
  };
}
