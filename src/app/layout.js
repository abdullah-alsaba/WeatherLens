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
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}