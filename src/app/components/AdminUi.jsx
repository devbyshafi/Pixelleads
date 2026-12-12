"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  FiActivity, FiBell, FiMail, FiMessageCircle, FiDollarSign, FiBarChart2,
  FiAlertTriangle,
  FiArrowUpRight,
  FiBox,
  FiCheckCircle,
  FiChevronRight,
  FiMenu,
  FiCreditCard,
  FiDatabase,
  FiDownloadCloud,
  FiFileText,
  FiGrid,
  FiInbox,
  FiMoon,
  FiSearch,
  FiServer,
  FiShoppingCart,
  FiSliders,
  FiSun,
  FiUserCheck,
  FiUsers,
  FiX,
} from "react-icons/fi";
import SignOutButton from "./SignOutButton";
import { useAuthSession } from "./AuthSessionProvider";

export const ADMIN_LINKS = [
  { href: "/admin", label: "Overview", icon: FiGrid, description: "Dashboard" },
  { href: "/admin/orders", label: "Orders", icon: FiShoppingCart, description: "Fulfillment" },
  { href: "/admin/custom-orders", label: "Requests", icon: FiInbox, description: "Custom quotes" },
  { href: "/admin/datasets", label: "Datasets", icon: FiDatabase, description: "Catalog" },
  { href: "/admin/quotes", label:"Quotes", icon:FiFileText, description:"Create and manage offers" },
  { href: "/admin/support", label:"Support", icon:FiMessageCircle, description:"Inbox and refunds" },
  { href: "/admin/activity", label:"Activity & alerts", icon:FiBell, description:"Notifications, reviews and history" },
  { href: "/admin/traffic", label: "Traffic", icon: FiActivity, description: "Visitors" },
  { href: "/admin/insights", label:"Sales & discovery", icon:FiBarChart2, description:"Revenue and search analytics",roles:["OWNER","ADMIN","FINANCE"] },
  { href: "/admin/pricing", label:"Pricing", icon:FiDollarSign, description:"Record tiers and prices",roles:["OWNER","ADMIN","FINANCE"] },
  { href: "/admin/newsletter", label:"Newsletter", icon:FiMail, description:"Campaigns and subscribers",roles:["OWNER","ADMIN"] },
  { href: "/admin/payments", label: "Payments", icon: FiCreditCard, description: "Crypto wallets" },
  { href: "/admin/users", label: "Users", icon: FiUsers, description: "Accounts, staff and access" },
];

const STATUS_TONES = {
  READY: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  PUBLISHED: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  FULFILLED: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  PAID: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  APPROVED: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  DELIVERED: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100",
  PROCESSING: "border-cyan-300/25 bg-cyan-400/10 text-cyan-100",
  NEW: "border-cyan-300/25 bg-cyan-400/10 text-cyan-100",
  QUALIFIED: "border-sky-300/25 bg-sky-400/10 text-sky-100",
  QUOTED: "border-violet-300/25 bg-violet-400/10 text-violet-100",
  PENDING: "border-amber-300/25 bg-amber-400/10 text-amber-100",
  PENDING_PAYMENT: "border-amber-300/25 bg-amber-400/10 text-amber-100",
  DRAFT: "border-slate-300/20 bg-slate-400/10 text-slate-200",
  CLOSED: "border-slate-300/20 bg-slate-400/10 text-slate-200",
  CANCELLED: "border-rose-300/25 bg-rose-400/10 text-rose-100",
  REFUNDED: "border-rose-300/25 bg-rose-400/10 text-rose-100",
  FAILED: "border-rose-300/25 bg-rose-400/10 text-rose-100",
};

const METRIC_ICONS = {
  alert: FiAlertTriangle,
  activity: FiActivity,
  box: FiBox,
  check: FiCheckCircle,
  database: FiDatabase,
  download: FiDownloadCloud,
  file: FiFileText,
  orders: FiShoppingCart,
  server: FiServer,
  userCheck: FiUserCheck,
  users: FiUsers,
};

const DAY_CHART_COLORS = ["#13735a", "#1567a2", "#a25d13", "#7750b1", "#b13c62", "#536879"];
const CHART_COLORS = ["#78c8b9", "#38bdf8", "#fbbf24", "#a78bfa", "#fb7185", "#94a3b8"];

const AdminThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
});

function joinClasses(...classes) {
  return classes.filter(Boolean).join(" ");
}

function currentPage(pathname) {
  return ADMIN_LINKS.find((item) => item.href === pathname) || ADMIN_LINKS.find((item) => pathname.startsWith(`${item.href}/`)) || ADMIN_LINKS[0];
}

function formatName(session) {
  const user = session?.user;
  return user?.name || user?.email || "Admin";
}

function useAdminTheme() {
  return useContext(AdminThemeContext);
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface-strong)] px-3 py-2 text-xs shadow-2xl">
      <p className="mb-1 font-black text-[color:var(--text)]">{label}</p>
      <div className="space-y-1">
        {payload.map((item) => (
          <p key={item.dataKey || item.name} className="flex items-center gap-2 text-[color:var(--muted)]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span>{item.name || item.dataKey}: {item.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

export function AdminBrand({ compact = false }) {
  const { theme } = useAdminTheme();
  const src = theme === "light" ? "/assets/img/logo-pixelleads-transparent.png" : "/assets/img/logo-pixelleads-transparent-dark.png";
  return <Link href="/admin" className="admin-brand" aria-label="Pixelleads admin overview">
    <Image src={src} alt="Pixelleads" width={compact ? 106 : 145} height={36} priority />
  </Link>;
}

function AdminThemeToggle() {
  const { theme, toggleTheme } = useAdminTheme();
  const isLight = theme === "light";
  const Icon = isLight ? FiMoon : FiSun;
  return (
    <button type="button" onClick={toggleTheme} className="admin-icon"
      aria-label={isLight ? "Switch admin to night mode" : "Switch admin to day mode"}>
      <Icon />
    </button>
  );
}

const SHORTCUTS = [
  ...ADMIN_LINKS,
  { href: "/admin/orders?queue=review", label: "Review payment proofs", icon: FiCreditCard },
  { href: "/admin/orders?queue=paid", label: "Deliver paid orders", icon: FiDownloadCloud },
  { href: "/admin/datasets?upload=1", label: "Create dataset", icon: FiDatabase },
  { href: "/admin/datasets?preview=FAILED", label: "Failed previews", icon: FiAlertTriangle },
  { href: "/account", label: "Account settings", icon: FiUserCheck },
  { href: "/", label: "View storefront", icon: FiArrowUpRight },
];

function AlertsLink(){
  const [count,setCount]=useState(null);
  useEffect(()=>{
    const ctl=new AbortController();
    async function update(){
      if(document.hidden)return;
      try{
        const res=await fetch("/api/admin/alerts",{signal:ctl.signal,cache:"no-store"});
        if(res.ok) setCount((await res.json()).count);
      }catch{/* The activity page remains available. */}
    }
    update();
    const timer=setInterval(update,60000);
    return ()=>{clearInterval(timer);ctl.abort();};
  },[]);
  return <Link href="/admin/activity" className="admin-icon relative shrink-0" aria-label={"Activity and alerts"+(count?" · "+count+" waiting":"")}>
    <FiBell/>{count>0&&<span className="absolute -right-1 -top-1 rounded-full bg-[var(--brand-primary)] px-1.5 text-xs font-extrabold text-[var(--admin-on-primary)]">{count>99?"99+":count}</span>}
  </Link>;
}

function visibleTo(item,user){return !item.roles || user?.roles?.some(role=>item.roles.includes(role));}

export function AdminTopbar() {
  const pathname = usePathname();
  const page = currentPage(pathname);
  const { data: session, status } = useAuthSession();
  const userLabel = status === "loading" ? "Checking session" : formatName(session);
  const [showMenu, setShowMenu] = useState(false);
  const [q, setQ] = useState("");
  const [local, setLocal] = useState(false);
  const input = useRef(null);
  const matches = SHORTCUTS.filter(item=>visibleTo(item,session?.user)).filter(({ label, description }) =>
    (label + " " + (description || "")).toLowerCase().includes(q.trim().toLowerCase())
  );

  function openMenu() {
    setQ("");
    setShowMenu(true);
  }
  useEffect(() => {
    // Determine local builds from the address bar, independently of build mode.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocal(["localhost", "127.0.0.1", "[::1]"].includes(location.hostname));
    function key(event) {
      if (event.defaultPrevented || document.querySelector("dialog[open]")) return;
      if (event.key === "/" && !event.altKey && !event.metaKey && !event.ctrlKey &&
        !event.target.closest("input,textarea,select,[contenteditable]")) {
        event.preventDefault();
        openMenu();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (showMenu && !window.matchMedia("(pointer: coarse)").matches) input.current?.focus();
  }, [showMenu]);

  return (
    <header className="admin-topbar">
      <div className="admin-crumb"><span>Admin</span><FiChevronRight />{page.label}</div>
      <div className="lg:hidden"><AdminBrand compact /></div>
      <button className="admin-switch" onClick={openMenu} aria-haspopup="dialog">
        <FiSearch className="hidden lg:block" /><FiMenu className="lg:hidden" />
        <span className="hidden lg:inline">Find a page or task</span>
        <span className="lg:hidden">{page.label}</span><kbd>/</kbd>
      </button>
      {local && <span className="admin-local"><FiServer />Local</span>}
      <AlertsLink />
      <AdminThemeToggle />
      <Link href="/account" className="admin-account" title={userLabel}>
        <span aria-hidden="true">{userLabel.slice(0,1).toUpperCase()}</span>
        <b className="truncate">{userLabel}</b>
      </Link>
      <AdminPopup open={showMenu} title="Go to" onClose={() => setShowMenu(false)}>
        <input type="search" className="pl-input" aria-label="Find a page or task" placeholder="Find a page or task"
          ref={input} value={q} onChange={event => setQ(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) event.currentTarget.nextElementSibling.querySelector("a")?.click();
          }} />
        <nav aria-label="Admin shortcuts" className="admin-shortcuts">
          {matches.map(({ href, label, icon: Icon }) =>
            <Link key={href} href={href} prefetch={false} onClick={() => setShowMenu(false)} aria-current={pathname === href ? "page" : undefined}>
              <Icon />{label}<FiChevronRight className="ml-auto" />
            </Link>)}
          {!matches.length && <p className="py-3" role="status">No matching pages or tasks.</p>}
        </nav>
        <div className="lg:hidden mt-3"><SignOutButton className="admin-signout" /></div>
      </AdminPopup>
    </header>
  );
}

export function AdminShell({ children }) {
  const {data:authData}=useAuthSession();
  const pathname = usePathname();
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem("admin-theme") === "light") setTheme("light");
    } catch { /* Default to dark if storage is disabled. */ }
  }, []);
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("admin-theme", next); } catch { /* Session only. */ }
  }
  return (
    <AdminThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={"admin-workspace admin-theme-" + theme}>
        <a href="#admin-content" className="sr-only focus:not-sr-only">Skip to content</a>
        <aside className="admin-sidebar">
          <AdminBrand />
          <nav aria-label="Admin pages">
            {["Workspace","Management"].map((label,index) => <div key={label}>
              <p>{label}</p>
              {(index ? ADMIN_LINKS.slice(7) : ADMIN_LINKS.slice(0,7)).filter(item=>visibleTo(item,authData?.user)).map(({href, label, icon: Icon}) =>
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                  <Icon />{label}
                </Link>)}
            </div>)}
          </nav>
          <div className="admin-sidebar-foot">
            <Link href="/"><FiArrowUpRight />View storefront</Link>
            <SignOutButton className="admin-signout" />
          </div>
        </aside>
        <div className="min-w-0">
          <AdminTopbar key={pathname} />
          <div id="admin-content" tabIndex={-1}>{children}</div>
        </div>
      </div>
    </AdminThemeContext.Provider>
  );
}

export function AdminPageHeader({ title, description, actions, stats, children }) {
  return (
    <div className="admin-page-heading">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="min-w-0">
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      {stats && <div className="admin-stats mt-5">{stats}</div>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function AdminInsightCard({ label, value, detail, meta, iconName = "box", tone = "default", href }) {
  const Icon = METRIC_ICONS[iconName] || FiBox;
  const Tag = href ? Link : "article";
  return (
    <Tag className="admin-stat" data-tone={tone} {...(href ? {href} : {})}>
      <div className="admin-stat-label"><Icon />{label}{href && <FiArrowUpRight className="ml-auto" />}</div>
      <strong key={value}>{value}</strong>
      {detail && <p>{detail}</p>}
      {meta && <p>{meta}</p>}
    </Tag>
  );
}

export function AdminMetricCard(props) {
  return <AdminInsightCard {...props} />;
}

export function AdminPanel({ title, description, action, children, className = "" }) {
  return (
    <section className={joinClasses("min-w-0 rounded-[1.25rem] border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-5", className)}>
      {(title || description || action) && (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            {title ? <h2 className="text-lg font-black tracking-tight text-[color:var(--text)]">{title}</h2> : null}
            {description ? <p className="mt-1 text-sm leading-6 text-[color:var(--muted)]">{description}</p> : null}
          </div>
          {action ? <div className="admin-panel-action shrink-0">{action}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}

export function AdminChartPanel({ title, description, data = [], type = "area", series = [], breakdown = [], height = 260, action }) {
  const { theme } = useAdminTheme();
  const palette = theme === "light" ? DAY_CHART_COLORS : CHART_COLORS;
  const normalizedSeries = (series.length ? series : [{ dataKey: "value", name: "Value" }]).map((item, i) => {
    const colorIndex = CHART_COLORS.indexOf(item.color);
    return { ...item, color: colorIndex >= 0 ? palette[colorIndex] : item.color || palette[i % palette.length] };
  });
  const hasData = type === "donut" ? breakdown.some((item) => item.value > 0) : data.some((row) => normalizedSeries.some((item) => Number(row[item.dataKey] || 0) > 0));

  return (
    <AdminPanel title={title} description={description} action={action}>
      {hasData ? (
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 400, height }}>
            {type === "donut" ? (
              <PieChart>
                <Tooltip content={<ChartTooltip />} />
                <Pie isAnimationActive={false} data={breakdown} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={3}>
                  {breakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
              </PieChart>
            ) : type === "bar" ? (
              <BarChart data={data} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--admin-border)" />
                <XAxis dataKey="label" tick={{ fill: "var(--muted)", fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={18} interval="preserveStartEnd" />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                {normalizedSeries.map((item) => (
                  <Bar isAnimationActive={false} key={item.dataKey} dataKey={item.dataKey} name={item.name} fill={item.color} radius={[8, 8, 0, 0]} />
                ))}
              </BarChart>
            ) : (
              <AreaChart data={data} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                <defs>
                  {normalizedSeries.map((item) => (
                    <linearGradient key={item.dataKey} id={`admin-${item.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={item.color} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={item.color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid vertical={false} stroke="var(--admin-border)" />
                <XAxis dataKey="label" tick={{ fill: "var(--muted)", fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={18} interval="preserveStartEnd" />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<ChartTooltip />} />
                {normalizedSeries.map((item) => (
                  <Area
                    isAnimationActive={false}
                    key={item.dataKey}
                    type="monotone"
                    dataKey={item.dataKey}
                    name={item.name}
                    stroke={item.color}
                    strokeWidth={2}
                    fill={`url(#admin-${item.dataKey})`}
                  />
                ))}
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      ) : (
        <AdminEmptyState title="No chart data yet" description="No activity has been recorded for this view." />
      )}
      {type !== "donut" && hasData && <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[color:var(--muted)]">
        {normalizedSeries.map((item) => <span className="flex items-center gap-2" key={item.dataKey}>
          <span className="w-3 h-2 rounded-sm" style={{background: item.color}} />{item.name}
        </span>)}
      </div>}
      {type === "donut" && hasData ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {breakdown.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between gap-3 rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] px-3 py-2 text-xs">
              <span className="flex min-w-0 items-center gap-2 text-[color:var(--muted)]">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: palette[index % palette.length] }} />
                <span className="truncate">{item.name.replaceAll("_", " ")}</span>
              </span>
              <span className="font-black text-[color:var(--text)]">{item.value}</span>
            </div>
          ))}
        </div>
      ) : null}
    </AdminPanel>
  );
}

export function AdminQueueList({ items = [], emptyText = "No records need attention." }) {
  if (!items.length) {
    return <div className="rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-4 text-sm font-semibold text-[color:var(--muted)]">{emptyText}</div>;
  }

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <Link key={item.id || `${item.href}-${item.title}-${item.meta}-${index}`} href={item.href} className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3 transition hover:border-[color:var(--admin-border-strong)] hover:bg-[color:var(--admin-nav-hover)]">
          <span className="min-w-0">
            <span className="block truncate text-sm font-black text-[color:var(--text)] group-hover:text-[color:var(--brand-primary)]">{item.title}</span>
            <span className="mt-1 block truncate text-xs text-[color:var(--muted)]">{item.meta}</span>
          </span>
          {item.status ? <AdminStatusBadge status={item.status} /> : <FiArrowUpRight className="shrink-0 text-[color:var(--muted)]" />}
        </Link>
      ))}
    </div>
  );
}

export function AdminStatusBadge({ status, children }) {
  const normalized = String(status || "UNKNOWN").toUpperCase();
  const tone = STATUS_TONES[normalized] || "border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] text-[color:var(--muted)]";

  return (
    <span className={joinClasses("inline-flex w-fit min-h-7 items-center rounded-full border px-2.5 text-[10px] font-black uppercase tracking-[0.12em]", tone)}>
      {children || normalized.replaceAll("_", " ")}
    </span>
  );
}

export function AdminToolbar({ searchValue, onSearchChange, searchPlaceholder = "Search", searchLabel = searchPlaceholder, filters, actions }) {
  return (
    <div className="admin-toolbar flex flex-col gap-3 rounded-2xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] p-3 md:flex-row md:items-center md:justify-between">
      <label className="relative min-w-0 flex-1">
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
        <input
          value={searchValue || ""}
          onChange={(event) => onSearchChange?.(event.target.value)}
          aria-label={searchLabel}
          type="search"
          placeholder={searchPlaceholder}
          className="min-h-11 w-full rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] pl-10 pr-3 text-sm font-semibold text-[color:var(--text)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--admin-border-strong)]"
        />
      </label>
      <div className="flex flex-wrap gap-2">
        {filters}
        {actions}
      </div>
    </div>
  );
}

export function AdminEmptyState({ title = "No records", description = "Nothing to show yet." }) {
  return (
    <div className="rounded-2xl border border-dashed border-[color:var(--admin-border)] bg-[color:var(--admin-empty)] p-8 text-center">
      <FiSliders className="mx-auto text-2xl text-[color:var(--brand-primary)]" />
      <h3 className="mt-3 text-lg font-black text-[color:var(--text)]">{title}</h3>
      <p className="mt-1 text-sm text-[color:var(--muted)]">{description}</p>
    </div>
  );
}

export function AdminTableShell({ columns, header, children }) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-[color:var(--admin-border)] lg:block">
      <div className="grid gap-4 bg-[color:var(--admin-soft)] px-4 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-[color:var(--muted)]" style={{ gridTemplateColumns: columns }}>
        {header}
      </div>
      <div className="divide-y divide-[color:var(--admin-border)]">{children}</div>
    </div>
  );
}

export function AdminDataView({ items, columns, renderRow, renderCard, emptyTitle = "No records", emptyDescription = "Nothing to show yet." }) {
  if (!items.length) {
    return <AdminEmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <>
      <AdminTableShell columns={columns} header={renderRow.header}>
        {items.map(renderRow.body)}
      </AdminTableShell>
      <div className="space-y-3 lg:hidden">{items.map(renderCard)}</div>
    </>
  );
}

export function AdminActionGroup({ children }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}

export function AdminMessage({ type = "info", children }) {
  if (!children) return null;
  const tone = type === "error" ? "border-rose-300/25 bg-rose-400/10 text-rose-100" : "border-emerald-300/25 bg-emerald-400/10 text-emerald-100";
  return <div role={type === "error" ? "alert" : "status"} className={joinClasses("rounded-xl border px-4 py-3 text-sm font-semibold [overflow-wrap:anywhere]", tone)}>{children}</div>;
}

export function AdminPopup({ open, title, description, tone = "info", children, actions, onClose }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      const target = trigger?.isConnected && trigger !== document.body ? trigger : document.getElementById("admin-content");
      target?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;
  return (
    <dialog ref={ref} className="admin-modal" data-tone={tone} aria-labelledby={titleId}
      onCancel={event => {event.preventDefault(); onClose?.();}}
      onClick={event => {if (event.target === event.currentTarget) onClose?.();}}>
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id={titleId} className="text-xl font-extrabold tracking-tight">{title}</h2>
          {onClose && <button type="button" aria-label="Close popup" onClick={onClose} className="admin-icon"><FiX /></button>}
        </div>
        {description && <p className="mt-2 text-sm text-[color:var(--muted)]">{description}</p>}
        {children && <div className="mt-5">{children}</div>}
        {actions && <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{actions}</div>}
      </div>
    </dialog>
  );
}

export function AdminInput({ className = "", ...props }) {
  return (
    <input
      className={joinClasses("min-h-11 w-full rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] px-4 text-sm font-semibold text-[color:var(--text)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--admin-border-strong)]", className)}
      {...props}
    />
  );
}

export function AdminTextarea({ className = "", ...props }) {
  return (
    <textarea
      className={joinClasses("min-h-24 w-full rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-soft)] px-4 py-3 text-sm font-semibold text-[color:var(--text)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--admin-border-strong)]", className)}
      {...props}
    />
  );
}

export function AdminSelect({ className = "", children, ...props }) {
  return (
    <select
      className={joinClasses("admin-ui-select min-h-11 w-full rounded-xl border border-[color:var(--admin-border)] bg-[color:var(--admin-surface-strong)] px-3 text-sm font-bold text-[color:var(--text)] outline-none transition focus:border-[color:var(--admin-border-strong)]", className)}
      {...props}
    >
      {children}
    </select>
  );
}

export function AdminButton({ children, variant = "primary", className = "", ...props }) {
  const variantClass =
    variant === "ghost"
      ? "border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] text-[color:var(--text)] hover:border-[color:var(--admin-border-strong)] hover:bg-[color:var(--admin-nav-hover)]"
      : variant === "danger"
        ? "border border-rose-300/30 bg-rose-400/10 text-rose-100 hover:bg-rose-400/15"
        : "bg-[color:var(--brand-primary)] text-[color:var(--admin-on-primary)] hover:bg-[color:var(--brand-primary-hover)]";

  return (
    <button
      type="button"
      className={joinClasses("inline-flex min-h-10 items-center justify-center rounded-xl px-4 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-55", variantClass, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function AdminLinkButton({ href, children, variant = "primary" }) {
  const variantClass =
    variant === "ghost"
      ? "border border-[color:var(--admin-border)] bg-[color:var(--admin-surface)] text-[color:var(--text)] hover:border-[color:var(--admin-border-strong)]"
      : "bg-[color:var(--brand-primary)] text-[color:var(--admin-on-primary)] hover:bg-[color:var(--brand-primary-hover)]";

  return (
    <Link href={href} className={joinClasses("inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-black transition", variantClass)}>
      {children}
      <FiChevronRight />
    </Link>
  );
}
