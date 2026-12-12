"use client";

import { useState, Suspense } from "react";
import { usePathname } from "next/navigation";
import {Notice} from "../datasets/MarketControls";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import MobileNavigation from "./MobileNavigation";
import TrafficTracker from "./TrafficTracker";

export default function AppFrame({ children }) {
  const pathname = usePathname();
  const [editingConsent, setEditingConsent] = useState(false);
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return (
      <main className="relative z-10 min-h-screen w-full">
        {children}
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <Notice />
      <div className="relative z-10 pt-20 xl:grid xl:grid-cols-[240px_1fr]">
        <Sidebar />
        <main className="w-full min-w-0">
          <Suspense fallback={null}>
            <TrafficTracker editing={editingConsent} onClose={() => setEditingConsent(false)} />
          </Suspense>
          <div className="site-content">{children}</div>
          <Footer onPreferences={() => setEditingConsent(true)} />
        </main>
      </div>
      <MobileNavigation />
    </>
  );
}
