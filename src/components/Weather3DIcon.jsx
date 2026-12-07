"use client";

import { useId } from "react";

export default function Weather3DIcon({
  condition = "heavy-rain",
  className = "h-24 w-24 sm:h-28 sm:w-28",
}) {
  const uid = useId().replace(/:/g, "");
  const cloudGradId = `wl-cloud-${uid}`;
  const cloudBackGradId = `wl-cloud-back-${uid}`;
  const dropGradId = `wl-drop-${uid}`;
  const sunGradId = `wl-sun-${uid}`;
  const boltGradId = `wl-bolt-${uid}`;
  const glowGradId = `wl-glow-${uid}`;

  const showSun = condition === "clear" || condition === "partly-cloudy";
  const showCloud = condition !== "clear";
  const showRain =
    condition === "heavy-rain" ||
    condition === "rain" ||
    condition === "thunderstorm";
  const showHeavyDrops = condition === "heavy-rain";
  const showBolt = condition === "thunderstorm";
  const showSnow = condition === "snow";
  const showMist = condition === "mist";

  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      aria-hidden="true"
      className={`${className} drop-shadow-[0_12px_18px_rgba(2,12,34,0.55)] select-none`}
    >
      <defs>
        {/* 3D Cloud volumetric shading */}
        <linearGradient id={cloudGradId} x1="60" y1="18" x2="60" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        {/* Secondary cloud puff depth */}
        <linearGradient id={cloudBackGradId} x1="40" y1="22" x2="56" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        {/* Glossy 3D raindrop gradient */}
        <linearGradient id={dropGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>

        {/* Warm 3D Sun orb gradient */}
        <radialGradient id={sunGradId} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>

        {/* Sun ambient glow */}
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>

        {/* Lightning gradient */}
        <linearGradient id={boltGradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Sun (clear or partly cloudy) */}
      {showSun && (
        <g>
          <circle
            cx={condition === "clear" ? 60 : 78}
            cy={condition === "clear" ? 50 : 34}
            r={condition === "clear" ? 36 : 24}
            fill={`url(#${glowGradId})`}
          />
          <circle
            cx={condition === "clear" ? 60 : 78}
            cy={condition === "clear" ? 50 : 34}
            r={condition === "clear" ? 24 : 16}
            fill={`url(#${sunGradId})`}
          />
        </g>
      )}

      {/* Main 3D Cloud Body */}
      {showCloud && (
        <g>
          {/* Soft upper-back puff for depth */}
          <circle cx="48" cy="40" r="18" fill={`url(#${cloudBackGradId})`} opacity="0.55" />

          {/* Primary sculpted cloud silhouette */}
          <path
            d="M34 72H85C95.4934 72 104 63.4934 104 53C104 43.3143 96.753 35.3247 87.386 34.1471C84.3315 22.5675 73.7905 14 61.25 14C46.2002 14 34 26.2002 34 41.25C34 41.9462 34.0261 42.6361 34.0774 43.319C24.9963 44.8491 18 52.7478 18 62.25C18 67.6348 22.3652 72 27.75 72H34Z"
            fill={`url(#${cloudGradId})`}
          />

          {/* Subtle top specular highlight */}
          <path
            d="M42 29C47 21.5 55.5 18.5 64 19.5"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 3D Teardrop Raindrops */}
      {showRain && (
        <g>
          {/* Left drop */}
          <path
            d="M40 80C40 80 34.5 87.2 34.5 91C34.5 94.0376 36.9624 96.5 40 96.5C43.0376 96.5 45.5 94.0376 45.5 91C45.5 87.2 40 80 40 80Z"
            fill={`url(#${dropGradId})`}
          />
          {/* Center drop */}
          <path
            d="M60 82C60 82 54.5 89.2 54.5 93C54.5 96.0376 56.9624 98.5 60 98.5C63.0376 98.5 65.5 96.0376 65.5 93C65.5 89.2 60 82 60 82Z"
            fill={`url(#${dropGradId})`}
          />
          {/* Right drop (shown in heavy-rain and rain) */}
          {(showHeavyDrops || condition === "rain") && (
            <path
              d="M80 80C80 80 74.5 87.2 74.5 91C74.5 94.0376 76.9624 96.5 80 96.5C83.0376 96.5 85.5 94.0376 85.5 91C85.5 87.2 80 80 80 80Z"
              fill={`url(#${dropGradId})`}
            />
          )}
        </g>
      )}

      {/* Thunderstorm Lightning Bolt */}
      {showBolt && (
        <path
          d="M62 68L52 84H60L57 98L71 79H62.5L67 68H62Z"
          fill={`url(#${boltGradId})`}
        />
      )}

      {/* Snowflakes */}
      {showSnow && (
        <g fill="#E0F2FE">
          <circle cx="42" cy="86" r="4" />
          <circle cx="60" cy="91" r="4.5" />
          <circle cx="78" cy="86" r="4" />
        </g>
      )}

      {/* Mist bars */}
      {showMist && (
        <g stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" opacity="0.8">
          <line x1="28" y1="82" x2="92" y2="82" />
          <line x1="36" y1="91" x2="84" y2="91" />
        </g>
      )}
    </svg>
  );
}
