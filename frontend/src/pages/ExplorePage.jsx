import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Compass, SlidersHorizontal } from "lucide-react";
import PlacesGrid from "../components/places/PlacesGrid";
import Sidebar from "../components/layout/Sidebar";
import { useAppContext } from "../context/AppContext";

// ── Page Header ────────────────────────────────────────────────
const PageHeader = ({ onSidebarToggle, onFilterToggle }) => (
  <div className="
    flex items-center justify-between
    px-4 sm:px-6 py-4
    bg-white dark:bg-gray-900
    border-b border-gray-100 dark:border-gray-800
    shrink-0
  ">
    {/* Left — mobile sidebar + title */}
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
          <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-tight">
            Explore Lahore
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Discover places, food, hotels & more
          </p>
        </div>
      </div>
    </div>

    {/* Right — mobile filter toggle */}
    <button
      onClick={onFilterToggle}
      className="
        md:hidden
        flex items-center gap-1.5 px-3 py-1.5 rounded-lg
        text-xs font-medium
        border border-gray-200 dark:border-gray-700
        text-gray-500 dark:text-gray-400
        hover:bg-gray-50 dark:hover:bg-gray-800
        transition-colors duration-200
      "
    >
      <SlidersHorizontal className="w-3.5 h-3.5" />
      Filters
    </button>
  </div>
);

// ── Breadcrumb ─────────────────────────────────────────────────
const Breadcrumb = ({ category }) => (
  <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 px-1">
    <span>Lahore</span>
    <span>›</span>
    <span className="text-purple-600 dark:text-purple-400 font-medium capitalize">
      {category === "all" ? "All Places" : category}
    </span>
  </div>
);

// ── Main ExplorePage ───────────────────────────────────────────
const ExplorePage = () => {
  const {
    sidebarOpen,
    toggleSidebar,
    setSidebarOpen,
    activeCategory,
  } = useAppContext();

  const location = useLocation();

  // ── Sync category from router state ───────────────────────
  // e.g. when Sidebar navigates to /explore?category=food
  useEffect(() => {
    if (location.state?.category) {
      // setActiveCategory is already handled inside Sidebar
      // just close sidebar on mobile after navigation
      setSidebarOpen(false);
    }
  }, [location.state]);

  // ── Close sidebar when switching to desktop ────────────────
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
          onFilterToggle={toggleSidebar}
        />

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

            {/* Breadcrumb */}
            <Breadcrumb category={activeCategory} />

            {/* Places grid with search + sort + filters */}
            <PlacesGrid />

          </div>
        </div>

      </div>
    </div>
  );
};

export default ExplorePage;