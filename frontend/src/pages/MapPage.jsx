
import { useState, useEffect } from "react";
import { Menu, Map, Layers, Info } from "lucide-react";
import MapView from "../components/map/MapView";
import Sidebar from "../components/layout/Sidebar";
import { useAppContext } from "../context/AppContext";
import { getPlaces } from "../services/api";

// ── Map Stats Bar ──────────────────────────────────────────────
const MapStatsBar = ({ counts }) => {
  const stats = [
    { label: "All",        value: counts.all,        color: "bg-gray-400"   },
    { label: "Historical", value: counts.historical,  color: "bg-purple-500" },
    { label: "Food",       value: counts.food,        color: "bg-amber-500"  },
    { label: "Hotels",     value: counts.hotels,      color: "bg-blue-500"   },
    { label: "Parks",      value: counts.parks,       color: "bg-green-500"  },
    { label: "Shopping",   value: counts.shopping,    color: "bg-orange-500" },
  ];

  return (
    <div className="
      flex items-center gap-3 overflow-x-auto
      px-4 sm:px-6 py-3
      bg-white dark:bg-gray-900
      border-b border-gray-100 dark:border-gray-800
      scrollbar-hide shrink-0
    ">
      {stats.map(({ label, value, color }) => (
        <div
          key={label}
          className="
            flex items-center gap-2
            px-3 py-1.5 rounded-full shrink-0
            bg-gray-50 dark:bg-gray-800
            border border-gray-100 dark:border-gray-700
          "
        >
          <div className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
            {label}
          </span>
          <span className="
            text-xs font-bold
            text-gray-800 dark:text-gray-200
          ">
            {value ?? "—"}
          </span>
        </div>
      ))}
    </div>
  );
};

// ── Map Info Banner ────────────────────────────────────────────
const MapInfoBanner = ({ onDismiss }) => (
  <div className="
    flex items-start gap-3
    mx-4 mt-3 px-4 py-3 rounded-xl
    bg-purple-50 dark:bg-purple-900/20
    border border-purple-100 dark:border-purple-800
    shrink-0
  ">
    <Info className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
    <div className="flex-1 min-w-0">
      <p className="text-xs text-purple-700 dark:text-purple-300 leading-relaxed">
        <span className="font-semibold">Tip: </span>
        Click any marker to see place details. Use the legend to filter by
        category. Press the recenter button to return to Lahore.
      </p>
    </div>
    <button
      onClick={onDismiss}
      className="
        text-xs text-purple-400 dark:text-purple-500
        hover:text-purple-600 dark:hover:text-purple-300
        font-medium shrink-0 transition-colors
      "
    >
      Got it
    </button>
  </div>
);

// ── Page Header ────────────────────────────────────────────────
const PageHeader = ({ onSidebarToggle, totalPlaces }) => (
  <div className="
    flex items-center justify-between
    px-4 sm:px-6 py-4
    bg-white dark:bg-gray-900
    border-b border-gray-100 dark:border-gray-800
    shrink-0
  ">
    {/* Left */}
    <div className="flex items-center gap-3">
      <button
        onClick={onSidebarToggle}
        className="
          md:hidden w-8 h-8 rounded-lg
          flex items-center justify-center
          text-gray-500 dark:text-gray-400
          hover:bg-gray-100 dark:hover:bg-gray-800
          transition-colors duration-200
        "
        aria-label="Open sidebar"
      >
        <Menu className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2.5">
        <div className="
          w-8 h-8 rounded-lg shrink-0
          bg-purple-50 dark:bg-purple-900/20
          flex items-center justify-center
        ">
          <Map className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-tight">
            Lahore Map
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {totalPlaces > 0
              ? `${totalPlaces} places on the map`
              : "Loading places..."
            }
          </p>
        </div>
      </div>
    </div>

    {/* Right — legend hint */}
    <div className="
      hidden sm:flex items-center gap-1.5
      px-3 py-1.5 rounded-lg
      bg-gray-50 dark:bg-gray-800
      border border-gray-100 dark:border-gray-700
    ">
      <Layers className="w-3.5 h-3.5 text-gray-400" />
      <span className="text-xs text-gray-500 dark:text-gray-400">
        Toggle legend on map
      </span>
    </div>
  </div>
);

// ── Main MapPage ───────────────────────────────────────────────
const MapPage = () => {
  const {
    sidebarOpen,
    toggleSidebar,
    setSidebarOpen,
  } = useAppContext();

  const [counts,      setCounts]      = useState({
    all: 0, historical: 0, food: 0,
    hotels: 0, parks: 0, shopping: 0,
  });
  const [showBanner,  setShowBanner]  = useState(true);
  const [totalPlaces, setTotalPlaces] = useState(0);

  // ── Fetch counts per category ──────────────────────────────
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const all = await getPlaces("all");
        setTotalPlaces(all.length);

        // Count per category from the full list
        const newCounts = { all: all.length };
        ["historical", "food", "hotels", "parks", "shopping"].forEach((cat) => {
          newCounts[cat] = all.filter((p) => p.category === cat).length;
        });
        setCounts(newCounts);
      } catch (err) {
        console.error("Failed to fetch place counts:", err);
      }
    };
    fetchCounts();
  }, []);

  // ── Close sidebar on desktop resize ───────────────────────
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSidebarOpen]);

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">

      {/* ── Left Sidebar ──────────────────────────────────── */}
      <div className="
        hidden md:flex flex-col
        w-64 shrink-0
        border-r border-gray-100 dark:border-gray-800
        overflow-y-auto
        bg-white dark:bg-gray-900
      ">
        <Sidebar />
      </div>

      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden">
          <Sidebar />
        </div>
      )}

      {/* ── Main Content ──────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Page header */}
        <PageHeader
          onSidebarToggle={toggleSidebar}
          totalPlaces={totalPlaces}
        />

        {/* Category counts bar */}
        <MapStatsBar counts={counts} />

        {/* Info banner */}
        {showBanner && (
          <MapInfoBanner onDismiss={() => setShowBanner(false)} />
        )}

        {/* ── Map ─────────────────────────────────────────── */}
        <div className={`
          flex-1 min-h-0 overflow-hidden
          p-4 bg-gray-50 dark:bg-gray-950
          ${showBanner ? "pt-3" : "pt-4"}
        `}>
          <MapView />
        </div>

      </div>
    </div>
  );
};

export default MapPage;