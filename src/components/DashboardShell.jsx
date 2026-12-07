"use client";

import { useState } from "react";
import SidebarNav from "./SidebarNav";
import TopHeader from "./TopHeader";

export default function DashboardShell() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [hasNotifications, setHasNotifications] = useState(true);

  const handleSearchSubmit = (query) => {
    if (!query) return;
    setSearchQuery(query);
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-[calc(100dvh-3.5rem)]">
        {/* Section 2: Left Sidebar Navigation (Desktop) & Bottom Nav (Mobile) */}
        <SidebarNav
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          onProfileClick={() => setActiveNav("settings")}
        />

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col gap-5">
          {/* Section 2: Top Header (Search Bar, Notifications, Profile) */}
          <TopHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSearchSubmit}
            hasNotifications={hasNotifications}
            onNotificationClick={() => setHasNotifications(false)}
            onProfileClick={() => setActiveNav("settings")}
          />

          {/* Bento Grid Content Area */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
            {/* Section 3 placeholder: Current Weather Card */}
            <section className="lg:col-span-4 rounded-3xl glass-card p-6 min-h-[260px] flex items-center justify-center">
              <p className="text-sm text-slate-300 text-center">
                Current Weather Card (Section 3)
              </p>
            </section>

            {/* Section 5 placeholder: Weather Map / GPS Card */}
            <section className="lg:col-span-4 rounded-3xl glass-card p-6 min-h-[260px] flex items-center justify-center">
              <p className="text-sm text-slate-300 text-center">
                Weather Map Card (Section 5)
              </p>
            </section>

            {/* Section 4 placeholder: Popular Cities List */}
            <section className="lg:col-span-4 rounded-3xl glass-card p-6 min-h-[260px] flex items-center justify-center">
              <p className="text-sm text-slate-300 text-center">
                Popular Cities List (Section 4)
              </p>
            </section>

            {/* Section 6 placeholder: 7-Day Forecast Card */}
            <section className="lg:col-span-4 rounded-3xl glass-card p-6 min-h-[300px] flex items-center justify-center">
              <p className="text-sm text-slate-300 text-center">
                7-Day Forecast Card (Section 6)
              </p>
            </section>

            {/* Section 7 placeholder: Summary Chart Card */}
            <section className="lg:col-span-8 rounded-3xl glass-card p-6 min-h-[300px] flex items-center justify-center">
              <p className="text-sm text-slate-300 text-center">
                Summary Wave Chart Card (Section 7)
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
