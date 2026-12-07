# WeatherLens

A modern, responsive weather dashboard crafted with **Deep Glassmorphism**, real-time atmospheric analytics, and an adaptive Bento-grid interface.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## 🌐 Live Demo

Explore the live application here: **[https://weatherlens-alpha.vercel.app/](https://weatherlens-alpha.vercel.app/)**

## ✨ Features

- **🪟 Deep Glassmorphism UI:** Translucent frosted-glass cards (`backdrop-blur`, subtle `border-white/20` edges, and layered depth shadows) over a rich deep-blue atmospheric backdrop.
- **📐 Responsive Bento-Grid Layout:** Desktop sidebar navigation paired with a multi-card Bento grid, seamlessly collapsing into a vertical stack and bottom navigation bar down to `375px` mobile screens.
- **🌦️ Real-Time Weather & 7-Day Forecast:** Live current conditions (temperature, humidity, rain probability, wind speed, and UV index) alongside an interactive 7-day forecast list and custom 3D weather illustrations.
- **📈 Dynamic Summary Wave Chart:** Smooth gradient Bezier wave visualization with interactive `Summary`, `Hourly`, and `More Details` tabs plus clickable hourly time slots.
- **🔍 Smart City Search & GPS Detection:** Instant geocoding autocomplete suggestions by city name and one-click **"Current Location" (GPS)** lookup via the interactive Weather Map pin.
- **🌍 Country-Aware Popular Cities:** Dynamically updates the Popular Cities list to match major cities in your detected or searched country.
- **⚡ Shimmer Skeletons & Error Recovery:** Smooth reduced-motion-friendly loading skeletons and graceful error states with **Try Again** recovery controls.
- **🌡️ Unit Switching:** Toggle seamlessly between **Metric (`°C`, `km/h`)** and **Imperial (`°F`, `mph`)** in Preferences & Units.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router) & [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/) & custom 3D SVG weather icons
- **Data Visualization:** Custom responsive SVG Wave Chart
- **Weather APIs:** [OpenWeatherMap API](https://openweathermap.org/api) (current weather, 3-hour forecast, geocoding, nearby cities) with [Open-Meteo](https://open-meteo.com/) daily & UV enrichment
- **Hosting:** [Vercel](https://vercel.com/)

## 🚀 Getting Started

Follow these steps to run WeatherLens locally on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/abdullah-alsaba/WeatherLens.git
cd WeatherLens
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your OpenWeatherMap API key:

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_api_key_here
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 🔑 API Setup Guide

WeatherLens uses the **OpenWeatherMap** API for live weather data and location search:

1. Create a free account at [OpenWeatherMap](https://home.openweathermap.org/users/sign_up).
2. Navigate to **API keys** in your account dashboard and generate a new key (or copy your default key).
3. Paste the key into your `.env.local` file as `NEXT_PUBLIC_WEATHER_API_KEY`.
4. Note that newly created OpenWeatherMap API keys can take a few minutes to activate before returning `200 OK` responses.

## 📁 Project Structure

```text
weatherlens/
├── public/
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── CurrentWeatherCard.jsx
│   │   ├── DashboardShell.jsx
│   │   ├── ErrorStateCard.jsx
│   │   ├── ForecastCard.jsx
│   │   ├── PopularCitiesCard.jsx
│   │   ├── SidebarNav.jsx
│   │   ├── SummaryChartCard.jsx
│   │   ├── TopHeader.jsx
│   │   ├── Weather3DIcon.jsx
│   │   ├── WeatherConditionIcon.jsx
│   │   ├── WeatherMapCard.jsx
│   │   └── WeatherSkeletons.jsx
│   ├── hooks/
│   │   └── useWeatherDashboard.js
│   └── services/
│       └── weatherService.js
├── .env.local
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
└── package.json
```

## 📄 License & Credits

- **License:** Distributed under the [MIT License](https://opensource.org/licenses/MIT).
- **Author:** Developed by **Abdullah**.
