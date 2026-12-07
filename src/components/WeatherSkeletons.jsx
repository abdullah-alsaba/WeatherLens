"use client";

export function CurrentWeatherSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="lg:col-span-4 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between min-h-[268px]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="h-3 w-24 rounded-full skeleton-shimmer" />
          <div className="h-6 w-32 rounded-full skeleton-shimmer" />
        </div>
        <div className="h-6 w-20 rounded-full skeleton-shimmer" />
      </div>

      <div className="my-5 sm:my-6 flex items-center justify-between gap-3">
        <div className="h-14 w-28 rounded-2xl skeleton-shimmer" />
        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full skeleton-shimmer" />
      </div>

      <div className="border-t border-white/10 pt-4 mt-auto grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="flex flex-col items-center gap-1.5">
            <div className="h-4 w-4 rounded-full skeleton-shimmer" />
            <div className="h-4 w-10 rounded-full skeleton-shimmer" />
            <div className="h-3 w-11 rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WeatherMapSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="lg:col-span-4 flex-1 rounded-3xl glass-card p-5 sm:p-6 flex flex-col gap-3.5 min-h-[268px]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="h-5 w-28 rounded-full skeleton-shimmer" />
        <div className="h-5 w-24 rounded-full skeleton-shimmer" />
      </div>
      <div className="flex-1 min-h-[168px] sm:min-h-[192px] w-full rounded-2xl skeleton-shimmer" />
    </div>
  );
}

export function PopularCitiesSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="lg:col-span-4 flex-1 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[268px]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="h-5 w-28 rounded-full skeleton-shimmer" />
        <div className="hidden sm:block h-4 w-10 rounded-full skeleton-shimmer" />
      </div>
      <div className="space-y-3 mt-auto">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center justify-between gap-3 py-1.5">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full skeleton-shimmer" />
              <div className="h-4 w-20 rounded-full skeleton-shimmer" />
            </div>
            <div className="h-3.5 w-20 rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ForecastSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="lg:col-span-4 rounded-3xl glass-card p-5 sm:p-6 flex flex-col gap-3.5 min-h-[300px]"
    >
      <div className="h-5 w-32 rounded-full skeleton-shimmer" />
      <div className="flex flex-col gap-2.5 flex-1 justify-between">
        {[0, 1, 2, 3, 4, 5, 6].map((row) => (
          <div
            key={row}
            className="flex items-center justify-between gap-3 py-2 px-2 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full skeleton-shimmer" />
              <div className="h-4 w-24 rounded-full skeleton-shimmer" />
            </div>
            <div className="h-4 w-12 rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SummaryChartSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="lg:col-span-8 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[300px]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="h-5 w-24 rounded-full skeleton-shimmer" />
        <div className="h-8 w-44 rounded-full skeleton-shimmer" />
      </div>

      <div className="h-[155px] sm:h-[175px] w-full rounded-2xl skeleton-shimmer" />

      <div className="grid grid-cols-5 sm:grid-cols-7 gap-2 sm:gap-2.5 pt-1">
        {[0, 1, 2, 3, 4, 5, 6].map((slot) => (
          <div
            key={slot}
            className={`${
              slot >= 5 ? "hidden sm:flex" : "flex"
            } flex-col items-center gap-1.5 rounded-2xl py-2.5 px-1.5 bg-white/[0.03] border border-white/5`}
          >
            <div className="h-4 w-4 rounded-full skeleton-shimmer" />
            <div className="h-3.5 w-8 rounded-full skeleton-shimmer" />
            <div className="h-3 w-10 rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}
