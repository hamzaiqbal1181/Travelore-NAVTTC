import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getWeatherAnalysis } from "../../services/api";
import { Cloud, Sun, CloudRain, Wind, Thermometer, RefreshCw } from "lucide-react";

// ── Icon map ───────────────────────────────────────────────────
const conditionIcons = {
  PLEASANT: { icon: Sun,        color: "text-green-500",  bg: "bg-green-50 dark:bg-green-900/20",  border: "border-green-200 dark:border-green-800" },
  HOT:      { icon: Thermometer,color: "text-red-500",    bg: "bg-red-50 dark:bg-red-900/20",      border: "border-red-200 dark:border-red-800"     },
  WARM:     { icon: Sun,        color: "text-amber-500",  bg: "bg-amber-50 dark:bg-amber-900/20",  border: "border-amber-200 dark:border-amber-800" },
  COLD:     { icon: Cloud,      color: "text-blue-500",   bg: "bg-blue-50 dark:bg-blue-900/20",    border: "border-blue-200 dark:border-blue-800"   },
  RAINY:    { icon: CloudRain,  color: "text-blue-500",   bg: "bg-blue-50 dark:bg-blue-900/20",    border: "border-blue-200 dark:border-blue-800"   },
  DUSTY:    { icon: Wind,       color: "text-amber-500",  bg: "bg-amber-50 dark:bg-amber-900/20",  border: "border-amber-200 dark:border-amber-800" },
  FOGGY:    { icon: Cloud,      color: "text-gray-500",   bg: "bg-gray-50 dark:bg-gray-800",       border: "border-gray-200 dark:border-gray-700"   },
};

// ── Mini Stat ──────────────────────────────────────────────────
const MiniStat = ({ label, value }) => (
  <div className="flex flex-col items-center gap-0.5">
    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{value}</span>
    <span className="text-[10px] text-gray-400">{label}</span>
  </div>
);

// ── Main WeatherBanner ─────────────────────────────────────────
const WeatherBanner = ({ onSuggestPlaces, compact = false }) => {
  const [weather,     setWeather]     = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [refreshing,  setRefreshing]  = useState(false);
  const [dismissed,   setDismissed]   = useState(false);
  const navigate = useNavigate();

//   const fetchWeather = async (force = false) => {
//     try {
//       if (force) setRefreshing(true);
//       else       setLoading(true);

//       const res  = await fetch(
//         `${import.meta.env.VITE_API_BASE_URL}/weather/current`
//       );
//       const data = await res.json();
//       setWeather(data);
//     } catch (err) {
//       console.error("Weather fetch failed:", err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

const fetchWeather = async (force = false) => {
  try {
    if (force) setRefreshing(true);
    else       setLoading(true);

    const data = await getWeatherAnalysis();
    setWeather(data);
  } catch (err) {
    console.error("Weather fetch failed:", err);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};

  useEffect(() => { fetchWeather(); }, []);

  if (dismissed) return null;

  if (loading) {
    return (
      <div className="
        flex items-center gap-3 px-4 py-3 rounded-xl
        bg-gray-50 dark:bg-gray-800
        border border-gray-100 dark:border-gray-700
        animate-pulse
      ">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="flex flex-col gap-1 flex-1">
          <div className="h-3 w-32 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-48 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const style = conditionIcons[weather.condition] || conditionIcons.WARM;
  const Icon  = style.icon;

  if (compact) {
    return (
      <div className={`
        flex items-center gap-2 px-3 py-2 rounded-lg
        ${style.bg} border ${style.border}
      `}>
        <Icon className={`w-4 h-4 ${style.color} shrink-0`} />
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
          {weather.temp}°C · {weather.label}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
          {weather.advice}
        </span>
      </div>
    );
  }

  return (
    <div className={`
      rounded-xl border px-4 py-3
      ${style.bg} ${style.border}
      transition-all duration-300
    `}>
      <div className="flex items-start justify-between gap-3">

        {/* Left — weather info */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={`
            w-10 h-10 rounded-xl flex items-center justify-center shrink-0
            bg-white dark:bg-gray-900 shadow-sm
          `}>
            <Icon className={`w-5 h-5 ${style.color}`} />
          </div>

          <div className="flex flex-col gap-1 flex-1 min-w-0">
            {/* Headline */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-gray-800 dark:text-gray-100">
                {weather.icon} {weather.temp}°C in Lahore
              </span>
              <span className={`
                text-xs font-medium px-2 py-0.5 rounded-full
                bg-white dark:bg-gray-900 ${style.color}
              `}>
                {weather.label}
              </span>
            </div>

            {/* Advice */}
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              {weather.advice}
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-4 mt-1">
              <MiniStat label="Humidity"   value={`${weather.humidity}%`}     />
              <MiniStat label="Wind"       value={`${weather.wind_speed} km/h`} />
              <MiniStat label="Feels like" value={`${weather.feels_like}°C`}  />
            </div>

            {/* Suitable categories */}
            {weather.suitable_categories?.length > 0 && (
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <span className="text-[10px] text-gray-400">Best today:</span>
                {weather.suitable_categories.slice(0, 3).map((cat) => (
                  <span
                    key={cat}
                    className={`
                      text-[10px] font-medium px-1.5 py-0.5 rounded-full capitalize
                      bg-white dark:bg-gray-900 ${style.color}
                      border ${style.border}
                    `}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right — actions */}
        <div className="flex flex-col gap-1.5 shrink-0">
          {/* Refresh */}
          <button
            onClick={() => fetchWeather(true)}
            disabled={refreshing}
            className="
              w-7 h-7 rounded-lg flex items-center justify-center
              text-gray-400 hover:text-gray-600 dark:hover:text-gray-300
              hover:bg-white dark:hover:bg-gray-900
              transition-all duration-200
            "
            title="Refresh weather"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          </button>

          {/* Dismiss */}
          <button
            onClick={() => setDismissed(true)}
            className="
              w-7 h-7 rounded-lg flex items-center justify-center
              text-gray-300 hover:text-gray-500
              hover:bg-white dark:hover:bg-gray-900
              transition-all duration-200 text-xs
            "
            title="Dismiss"
          >
            ✕
          </button>
        </div>
      </div>

      {/* CTA button */}
      {onSuggestPlaces && (
        <button
          onClick={onSuggestPlaces}
          className={`
            mt-3 w-full py-2 rounded-lg text-xs font-semibold
            bg-white dark:bg-gray-900
            ${style.color}
            border ${style.border}
            hover:shadow-md transition-all duration-200
          `}
        >
          🗺️ Show me the best places for today's weather
        </button>
      )}
    </div>
  );
};

export default WeatherBanner;