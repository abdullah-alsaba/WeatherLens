export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-[calc(100dvh-3.5rem)]">
        {/* Section 2 placeholder: Desktop Left Sidebar Rail */}
        <aside
          aria-label="Sidebar navigation placeholder"
          className="hidden lg:flex lg:w-[76px] shrink-0 flex-col items-center justify-between rounded-[28px] glass-rail py-5"
        >
          <span className="text-[10px] font-medium tracking-wider uppercase text-slate-400 [writing-mode:vertical-rl] rotate-180">
            Sidebar (Sec 2)
          </span>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col gap-5">
          {/* Section 2 placeholder: Top Header (Search Bar, Notifications, Profile) */}
          <header className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3">
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              Top Header &amp; Search Bar (Section 2)
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Shell Ready
            </span>
          </header>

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

      {/* Section 2 placeholder: Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation placeholder"
        className="lg:hidden fixed inset-x-4 bottom-4 z-30 rounded-2xl glass-rail px-4 py-3 text-center"
      >
        <span className="text-xs font-medium text-slate-300">
          Mobile Bottom Navigation (Section 2)
        </span>
      </nav>
    </div>
  );
}
