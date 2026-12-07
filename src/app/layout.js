import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://weatherlens-alpha.vercel.app"),
  title: {
    default: "WeatherLens — Premium Weather Dashboard",
    template: "%s | WeatherLens",
  },
  description:
    "A visually stunning, fully responsive weather dashboard featuring deep Glassmorphism UI, real-time weather analytics, and a premium dark Bento-grid layout.",
  keywords: [
    "weather app",
    "weather dashboard",
    "glassmorphism",
    "Next.js weather",
    "Tailwind CSS",
    "WeatherLens",
    "real-time weather",
    "weather forecast",
  ],
  authors: [{ name: "Abdullah" }],
  creator: "Abdullah",
  openGraph: {
    title: "WeatherLens — Premium Weather Dashboard",
    description:
      "Experience weather forecasting in a premium glassmorphism interface. Real-time updates, elegant charts, and 7-day forecasts.",
    url: "https://weatherlens-alpha.vercel.app",
    siteName: "WeatherLens",
    images: [
      {
        url: "/WeatherLens — Desktop.png",
        width: 1200,
        height: 630,
        alt: "WeatherLens Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeatherLens — Premium Weather Dashboard",
    description:
      "Experience weather forecasting in a premium glassmorphism interface.",
    images: ["/WeatherLens — Desktop.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0B132B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col font-sans text-slate-100 weatherlens-canvas relative selection:bg-sky-400/30 selection:text-white">
        {/* Ambient decorative background layer (glows & top-right cloud silhouette) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          {/* Soft ambient atmospheric orbs */}
          <div className="absolute -top-32 -right-24 h-[440px] w-[440px] rounded-full bg-blue-500/15 blur-3xl" />
          <div className="absolute top-1/3 -left-32 h-[380px] w-[380px] rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute -bottom-36 right-1/4 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-3xl" />

          {/* Subtle top-right cloud silhouette matching the design backdrop */}
          <svg
            viewBox="0 0 420 260"
            fill="none"
            className="absolute -top-10 -right-12 w-[320px] sm:w-[420px] h-auto text-sky-300/[0.04]"
          >
            <path
              d="M350 220H118C72.7127 220 36 183.287 36 138C36 96.4697 66.8856 62.1726 106.929 56.7595C122.416 23.2875 156.299 0 195.6 0C246.798 0 288.786 39.4404 292.695 89.6562C297.694 88.5718 302.881 88 308.2 88C347.854 88 380 120.146 380 159.8C380 193.046 367.2 220 350 220Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Application content layer */}
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
