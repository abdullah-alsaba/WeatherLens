const OWM_BASE_URL = "https://api.openweathermap.org/data/2.5";
const OWM_GEO_URL = "https://api.openweathermap.org/geo/1.0";
const OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast";

export const COUNTRY_POPULAR_CITIES = {
  BD: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna"],
  IN: ["Delhi", "Mumbai", "Hyderabad", "Bengaluru", "Kolkata"],
  US: ["New York", "Los Angeles", "Chicago", "Miami", "Seattle"],
  GB: ["London", "Manchester", "Birmingham", "Edinburgh", "Bristol"],
  CA: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
  AU: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
  PK: ["Karachi", "Lahore", "Islamabad", "Peshawar", "Multan"],
  AE: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Al Ain"],
  SA: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
  DE: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
  FR: ["Paris", "Lyon", "Marseille", "Toulouse", "Nice"],
  JP: ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Sapporo"],
  SG: ["Singapore", "Jurong West", "Woodlands", "Tampines", "Punggol"],
  MY: ["Kuala Lumpur", "George Town", "Johor Bahru", "Kota Kinabalu", "Ipoh"],
  ID: ["Jakarta", "Surabaya", "Bandung", "Medan", "Denpasar"],
  TR: ["Istanbul", "Ankara", "Izmir", "Antalya", "Bursa"],
  BR: ["Sao Paulo", "Rio de Janeiro", "Brasilia", "Salvador", "Curitiba"],
  IT: ["Rome", "Milan", "Naples", "Florence", "Venice"],
  ES: ["Madrid", "Barcelona", "Valencia", "Seville", "Malaga"],
  NL: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
  KR: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon"],
  CN: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu"],
  NZ: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Queenstown"],
  NP: ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Bharatpur"],
  LK: ["Colombo", "Kandy", "Galle", "Jaffna", "Negombo"],
  TH: ["Bangkok", "Chiang Mai", "Phuket", "Pattaya", "Hat Yai"],
  VN: ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hai Phong", "Can Tho"],
  PH: ["Manila", "Cebu City", "Davao", "Quezon City", "Baguio"],
  EG: ["Cairo", "Alexandria", "Giza", "Luxor", "Aswan"],
  ZA: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Gqeberha"],
  NG: ["Lagos", "Abuja", "Kano", "Ibadan", "Port Harcourt"],
  KE: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"],
  MX: ["Mexico City", "Guadalajara", "Monterrey", "Cancun", "Puebla"],
  AR: ["Buenos Aires", "Cordoba", "Rosario", "Mendoza", "Mar del Plata"],
  SE: ["Stockholm", "Gothenburg", "Malmo", "Uppsala", "Vasteras"],
  CH: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"],
  NO: ["Oslo", "Bergen", "Trondheim", "Stavanger", "Tromso"],
  PL: ["Warsaw", "Krakow", "Gdansk", "Wroclaw", "Poznan"],
  PT: ["Lisbon", "Porto", "Braga", "Coimbra", "Faro"],
  IE: ["Dublin", "Cork", "Galway", "Limerick", "Waterford"],
  QA: ["Doha", "Al Wakrah", "Al Khor", "Lusail", "Dukhan"],
  OM: ["Muscat", "Salalah", "Sohar", "Nizwa", "Sur"],
  KW: ["Kuwait City", "Hawalli", "Salmiya", "Al Ahmadi", "Jahra"],
  BH: ["Manama", "Riffa", "Muharraq", "Isa Town", "Sitra"],
};

export const POPULAR_CITY_QUERIES = COUNTRY_POPULAR_CITIES.IN.map((city) => ({
  id: city.toLowerCase(),
  name: city === "Bengaluru" ? "Bangalore" : city,
  query: `${city},IN`,
}));

export function getCountryDisplayName(countryCode) {
  if (!countryCode) return "";
  try {
    const displayNames = new Intl.DisplayNames(["en"], { type: "region" });
    return displayNames.of(countryCode.toUpperCase()) || countryCode;
  } catch {
    return countryCode;
  }
}

function getApiKey() {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_WEATHER_API_KEY in .env.local. Please add your OpenWeatherMap API key."
    );
  }
  return apiKey;
}

/**
 * Maps OpenWeatherMap weather condition codes & icon suffixes to WeatherLens icon types.
 */
export function mapOwmCondition(weatherObj) {
  if (!weatherObj) {
    return { conditionType: "cloudy", conditionLabel: "Cloudy" };
  }

  const id = weatherObj.id ?? 800;
  const icon = weatherObj.icon ?? "";
  const isNight = icon.endsWith("n");
  const rawDesc = weatherObj.description || weatherObj.main || "Clear";
  const conditionLabel = rawDesc
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  if (id >= 200 && id < 300) {
    return { conditionType: "thunderstorm", conditionLabel };
  }
  if (id >= 300 && id < 400) {
    return { conditionType: "drizzle", conditionLabel };
  }
  if (id >= 500 && id < 600) {
    const isHeavy = id >= 502 && id <= 504;
    return {
      conditionType: isHeavy ? "heavy-rain" : "rain",
      conditionLabel,
    };
  }
  if (id >= 600 && id < 700) {
    return { conditionType: "snow", conditionLabel };
  }
  if (id >= 700 && id < 800) {
    return { conditionType: "mist", conditionLabel };
  }
  if (id === 800) {
    return {
      conditionType: isNight ? "night" : "clear",
      conditionLabel: isNight ? "Clear Night" : "Clear Sky",
    };
  }
  if (id === 801 || id === 802) {
    return {
      conditionType: isNight ? "night" : "partly-cloudy",
      conditionLabel,
    };
  }

  return { conditionType: "cloudy", conditionLabel };
}

/**
 * Maps WMO weather codes (from Open-Meteo) to WeatherLens icon types.
 */
export function mapWmoCodeToCondition(code) {
  if (code === 0) return "clear";
  if (code === 1 || code === 2) return "partly-cloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "mist";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return code === 65 || code === 82 ? "heavy-rain" : "rain";
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "cloudy";
}

function formatForecastDate(dateInput) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return String(dateInput);

  const day = date.toLocaleDateString("en-GB", { day: "2-digit" });
  const month = date.toLocaleDateString("en-GB", { month: "short" });
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  return `${day} ${month}, ${weekday}`;
}

function formatHourLabel(unixSeconds, timezoneOffsetSeconds = 0) {
  const localMs = (unixSeconds + timezoneOffsetSeconds) * 1000;
  const date = new Date(localMs);
  const hours = String(date.getUTCHours()).padStart(2, "0");
  return `${hours}:00`;
}

function formatWindDirection(deg) {
  if (typeof deg !== "number") return "N/A";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return `${dirs[index]} (${Math.round(deg)}°)`;
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    let message = `Weather API request failed (${response.status})`;
    try {
      const errData = await response.json();
      if (errData?.message) {
        message =
          errData.message.charAt(0).toUpperCase() + errData.message.slice(1);
      }
    } catch {
      // ignore non-JSON error body
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

/**
 * Enriches OpenWeatherMap responses with 7-day daily forecast & UV index via Open-Meteo.
 * Gracefully returns null if unavailable so OWM data still renders cleanly.
 */
async function fetchOpenMeteoSupplement(lat, lon, units = "metric", signal) {
  try {
    const tempUnit = units === "imperial" ? "fahrenheit" : "celsius";
    const url = `${OPEN_METEO_URL}?latitude=${lat}&longitude=${lon}&current=uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=${tempUnit}&timezone=auto&forecast_days=7`;
    return await fetchJson(url, signal);
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    return null;
  }
}

/**
 * Fallback 5-to-7 day aggregation from OWM 3-hour forecast if Open-Meteo is unreachable.
 */
function buildFallbackDailyForecast(forecastList) {
  const byDay = new Map();

  for (const item of forecastList || []) {
    const dayKey = new Date(item.dt * 1000).toISOString().slice(0, 10);
    const existing = byDay.get(dayKey);
    const tempMax = item.main?.temp_max ?? item.main?.temp ?? 0;
    const tempMin = item.main?.temp_min ?? item.main?.temp ?? 0;

    if (!existing) {
      byDay.set(dayKey, {
        id: dayKey,
        dateLabel: formatForecastDate(dayKey),
        conditionType: mapOwmCondition(item.weather?.[0]).conditionType,
        high: Math.round(tempMax),
        low: Math.round(tempMin),
      });
    } else {
      existing.high = Math.max(existing.high, Math.round(tempMax));
      existing.low = Math.min(existing.low, Math.round(tempMin));
    }
  }

  return Array.from(byDay.values()).slice(0, 7);
}

function normalizeWeatherBundle(currentData, forecastData, meteoData, units) {
  const unitChar = units === "imperial" ? "F" : "C";
  const speedUnit = units === "imperial" ? "mph" : "km/h";
  const rawWind = currentData.wind?.speed ?? 0;
  const windSpeed =
    units === "imperial" ? Math.round(rawWind) : Math.round(rawWind * 3.6);
  const gustRaw = currentData.wind?.gust;
  const windGust =
    typeof gustRaw === "number"
      ? `${units === "imperial" ? Math.round(gustRaw) : Math.round(gustRaw * 3.6)} ${speedUnit}`
      : `${windSpeed} ${speedUnit}`;

  const { conditionType, conditionLabel } = mapOwmCondition(
    currentData.weather?.[0]
  );

  const timezoneOffset = forecastData?.city?.timezone ?? currentData.timezone ?? 0;
  const hourlyList = (forecastData?.list || []).slice(0, 7);

  const hourly = hourlyList.map((slot) => {
    const rainChance = Math.round((slot.pop ?? 0) * 100);
    const temp = Math.round(slot.main?.temp ?? currentData.main?.temp ?? 0);
    const slotCondition = mapOwmCondition(slot.weather?.[0]).conditionType;
    return {
      time: formatHourLabel(slot.dt, timezoneOffset),
      rainChance,
      temp,
      conditionType: slotCondition,
      waveValue: Math.max(12, Math.min(95, Math.round(rainChance * 0.6 + temp))),
    };
  });

  const firstRainChance =
    hourly[0]?.rainChance ??
    (currentData.rain ? 90 : Math.min(100, currentData.clouds?.all ?? 0));

  const uvIndex =
    typeof meteoData?.current?.uv_index === "number"
      ? Math.round(meteoData.current.uv_index)
      : Math.max(1, Math.round((100 - (currentData.clouds?.all ?? 40)) / 15));

  let forecast = [];
  if (meteoData?.daily?.time?.length) {
    forecast = meteoData.daily.time.slice(0, 7).map((dateStr, idx) => ({
      id: dateStr,
      dateLabel: formatForecastDate(`${dateStr}T12:00:00`),
      conditionType: mapWmoCodeToCondition(meteoData.daily.weather_code?.[idx]),
      high: Math.round(meteoData.daily.temperature_2m_max?.[idx] ?? 0),
      low: Math.round(meteoData.daily.temperature_2m_min?.[idx] ?? 0),
    }));
  } else {
    forecast = buildFallbackDailyForecast(forecastData?.list);
  }

  const visibilityKm =
    typeof currentData.visibility === "number"
      ? `${(currentData.visibility / 1000).toFixed(1)} km`
      : "N/A";

  const details = [
    {
      id: "feels-like",
      label: "Feels Like",
      value: `${Math.round(currentData.main?.feels_like ?? currentData.main?.temp ?? 0)}°${unitChar}`,
    },
    {
      id: "pressure",
      label: "Pressure",
      value: `${currentData.main?.pressure ?? 1013} hPa`,
    },
    {
      id: "visibility",
      label: "Visibility",
      value: visibilityKm,
    },
    {
      id: "wind-dir",
      label: "Wind Gust",
      value: windGust,
    },
    {
      id: "clouds",
      label: "Cloud Cover",
      value: `${currentData.clouds?.all ?? 0}%`,
    },
    {
      id: "direction",
      label: "Wind Dir",
      value: formatWindDirection(currentData.wind?.deg),
    },
  ];

  return {
    current: {
      city: currentData.name,
      country: currentData.sys?.country || "",
      conditionLabel,
      conditionType,
      temperature: Math.round(currentData.main?.temp ?? 0),
      unit: unitChar,
      windUnit: speedUnit,
      humidity: currentData.main?.humidity ?? 0,
      rainChance: firstRainChance,
      windSpeed,
      uvIndex,
      lat: currentData.coord?.lat,
      lon: currentData.coord?.lon,
    },
    hourly,
    forecast,
    details,
  };
}

/**
 * Fetches full weather bundle (current, hourly, 7-day forecast, details) by city name.
 */
export async function fetchWeatherByCity(city, units = "metric", signal) {
  const apiKey = getApiKey();
  const trimmed = city?.trim();
  if (!trimmed) {
    throw new Error("Please enter a city name to search.");
  }

  const currentUrl = `${OWM_BASE_URL}/weather?q=${encodeURIComponent(
    trimmed
  )}&units=${units}&appid=${apiKey}`;

  const currentData = await fetchJson(currentUrl, signal);
  const { lat, lon } = currentData.coord;

  const forecastUrl = `${OWM_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`;
  const [forecastData, meteoData] = await Promise.all([
    fetchJson(forecastUrl, signal),
    fetchOpenMeteoSupplement(lat, lon, units, signal),
  ]);

  return normalizeWeatherBundle(currentData, forecastData, meteoData, units);
}

/**
 * Fetches full weather bundle by GPS latitude & longitude.
 */
export async function fetchWeatherByCoords(lat, lon, units = "metric", signal) {
  const apiKey = getApiKey();

  const currentUrl = `${OWM_BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`;
  const forecastUrl = `${OWM_BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`;

  const [currentData, forecastData, meteoData] = await Promise.all([
    fetchJson(currentUrl, signal),
    fetchJson(forecastUrl, signal),
    fetchOpenMeteoSupplement(lat, lon, units, signal),
  ]);

  return normalizeWeatherBundle(currentData, forecastData, meteoData, units);
}

/**
 * Fetches current weather summaries for the Popular Cities card.
 */
export async function fetchPopularCitiesWeather(
  cityQueries = POPULAR_CITY_QUERIES,
  units = "metric",
  signal
) {
  const apiKey = getApiKey();

  const results = await Promise.allSettled(
    cityQueries.map(async (cityItem) => {
      const url = `${OWM_BASE_URL}/weather?q=${encodeURIComponent(
        cityItem.query || cityItem.name
      )}&units=${units}&appid=${apiKey}`;
      const data = await fetchJson(url, signal);
      const { conditionType, conditionLabel } = mapOwmCondition(
        data.weather?.[0]
      );

      return {
        id: cityItem.id,
        name: cityItem.name,
        country: data.sys?.country || "",
        conditionLabel,
        conditionType,
        temp: Math.round(data.main?.temp ?? 0),
        lat: data.coord?.lat,
        lon: data.coord?.lon,
      };
    })
  );

  return results
    .filter((res) => res.status === "fulfilled")
    .map((res) => res.value);
}

/**
 * Fetches top 5 popular cities for a given country (curated list with /find fallback).
 */
export async function fetchPopularCitiesForLocation(
  { country, lat, lon },
  units = "metric",
  signal
) {
  const code = country?.toUpperCase();
  const curatedNames = code ? COUNTRY_POPULAR_CITIES[code] : null;

  if (curatedNames?.length) {
    const queries = curatedNames.map((cityName) => ({
      id: `${code.toLowerCase()}-${cityName.toLowerCase().replace(/\s+/g, "-")}`,
      name: cityName === "Bengaluru" ? "Bangalore" : cityName,
      query: `${cityName},${code}`,
    }));
    const list = await fetchPopularCitiesWeather(queries, units, signal);
    if (list.length > 0) return list;
  }

  if (typeof lat === "number" && typeof lon === "number") {
    const apiKey = getApiKey();
    const url = `${OWM_BASE_URL}/find?lat=${lat}&lon=${lon}&cnt=15&units=${units}&appid=${apiKey}`;
    const data = await fetchJson(url, signal);
    const seen = new Set();
    const filtered = [];

    for (const item of data?.list || []) {
      if (code && item.sys?.country && item.sys.country !== code) continue;
      const key = item.name?.toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);

      const { conditionType, conditionLabel } = mapOwmCondition(
        item.weather?.[0]
      );
      filtered.push({
        id: `${item.id || key}`,
        name: item.name,
        country: item.sys?.country || code || "",
        conditionLabel,
        conditionType,
        temp: Math.round(item.main?.temp ?? 0),
        lat: item.coord?.lat,
        lon: item.coord?.lon,
      });

      if (filtered.length >= 5) break;
    }

    if (filtered.length > 0) return filtered;
  }

  return fetchPopularCitiesWeather(POPULAR_CITY_QUERIES, units, signal);
}

/**
 * Searches matching cities via OpenWeatherMap Geocoding API for search suggestions.
 */
export async function searchCitySuggestions(query, limit = 5, signal) {
  const apiKey = getApiKey();
  const trimmed = query?.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const url = `${OWM_GEO_URL}/direct?q=${encodeURIComponent(
    trimmed
  )}&limit=${limit}&appid=${apiKey}`;

  const results = await fetchJson(url, signal);
  return (results || []).map((place) => ({
    id: `${place.name}-${place.lat}-${place.lon}`,
    name: place.name,
    state: place.state || "",
    country: place.country || "",
    lat: place.lat,
    lon: place.lon,
  }));
}
