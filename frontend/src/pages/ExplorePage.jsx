// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import { Menu, Compass, SlidersHorizontal } from "lucide-react";
// import PlacesGrid from "../components/places/PlacesGrid";
// import Sidebar from "../components/layout/Sidebar";
// import { useAppContext } from "../context/AppContext";

// // ── Page Header ────────────────────────────────────────────────
// const PageHeader = ({ onSidebarToggle, onFilterToggle }) => (
//   <div className="
//     flex items-center justify-between
//     px-4 sm:px-6 py-4
//     bg-white dark:bg-gray-900
//     border-b border-gray-100 dark:border-gray-800
//     shrink-0
//   ">
//     {/* Left — mobile sidebar + title */}
//     <div className="flex items-center gap-3">
//       <button
//         onClick={onSidebarToggle}
//         className="
//           md:hidden w-8 h-8 rounded-lg
//           flex items-center justify-center
//           text-gray-500 dark:text-gray-400
//           hover:bg-gray-100 dark:hover:bg-gray-800
//           transition-colors duration-200
//         "
//         aria-label="Open sidebar"
//       >
//         <Menu className="w-4 h-4" />
//       </button>

//       <div className="flex items-center gap-2.5">
//         <div className="
//           w-8 h-8 rounded-lg shrink-0
//           bg-purple-50 dark:bg-purple-900/20
//           flex items-center justify-center
//         ">
//           <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
//         </div>
//         <div>
//           <h1 className="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-tight">
//             Explore Lahore
//           </h1>
//           <p className="text-xs text-gray-400 dark:text-gray-500">
//             Discover places, food, hotels & more
//           </p>
//         </div>
//       </div>
//     </div>

//     {/* Right — mobile filter toggle */}
//     <button
//       onClick={onFilterToggle}
//       className="
//         md:hidden
//         flex items-center gap-1.5 px-3 py-1.5 rounded-lg
//         text-xs font-medium
//         border border-gray-200 dark:border-gray-700
//         text-gray-500 dark:text-gray-400
//         hover:bg-gray-50 dark:hover:bg-gray-800
//         transition-colors duration-200
//       "
//     >
//       <SlidersHorizontal className="w-3.5 h-3.5" />
//       Filters
//     </button>
//   </div>
// );

// // ── Breadcrumb ─────────────────────────────────────────────────
// const Breadcrumb = ({ category }) => (
//   <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 px-1">
//     <span>Lahore</span>
//     <span>›</span>
//     <span className="text-purple-600 dark:text-purple-400 font-medium capitalize">
//       {category === "all" ? "All Places" : category}
//     </span>
//   </div>
// );

// // ── Main ExplorePage ───────────────────────────────────────────
// const ExplorePage = () => {
//   const {
//     sidebarOpen,
//     toggleSidebar,
//     setSidebarOpen,
//     activeCategory,
//   } = useAppContext();

//   const location = useLocation();

//   // ── Sync category from router state ───────────────────────
//   // e.g. when Sidebar navigates to /explore?category=food
//   useEffect(() => {
//     if (location.state?.category) {
//       // setActiveCategory is already handled inside Sidebar
//       // just close sidebar on mobile after navigation
//       setSidebarOpen(false);
//     }
//   }, [location.state]);

//   // ── Close sidebar when switching to desktop ────────────────
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth >= 768) setSidebarOpen(false);
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, [setSidebarOpen]);

//   return (
//     <div className="flex h-[calc(100vh-4rem)] overflow-hidden">

//       {/* ── Left Sidebar ──────────────────────────────────── */}
//       <div className="
//         hidden md:flex flex-col
//         w-64 shrink-0
//         border-r border-gray-100 dark:border-gray-800
//         overflow-y-auto
//         bg-white dark:bg-gray-900
//       ">
//         <Sidebar />
//       </div>

//       {/* Mobile Sidebar overlay */}
//       {sidebarOpen && (
//         <div className="md:hidden">
//           <Sidebar />
//         </div>
//       )}

//       {/* ── Main Content ──────────────────────────────────── */}
//       <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

//         {/* Page header */}
//         <PageHeader
//           onSidebarToggle={toggleSidebar}
//           onFilterToggle={toggleSidebar}
//         />

//         {/* Scrollable content area */}
//         <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

//             {/* Breadcrumb */}
//             <Breadcrumb category={activeCategory} />

//             {/* Places grid with search + sort + filters */}
//             <PlacesGrid />

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ExplorePage;
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Compass, SlidersHorizontal } from "lucide-react";
import PlacesGrid from "../components/places/PlacesGrid";
import Sidebar from "../components/layout/Sidebar";
import PlaceDetailModal from "../components/recommendations/PlaceDetailModal";
import { useAppContext } from "../context/AppContext";
import useRecommendations from "../hooks/useRecommendations";
import WeatherBanner from "../components/weather/WeatherBanner";
import { getPlaces } from "../services/api";

// ── Page Header ────────────────────────────────────────────────
const PageHeader = ({ onSidebarToggle, onFilterToggle }) => (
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
          <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>
        <div>
          <h1 className="
            font-semibold text-gray-800 dark:text-gray-100
            text-sm leading-tight
          ">
            Explore Lahore
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Click any place for AI recommendations
          </p>
        </div>
      </div>
    </div>

    {/* Right */}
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
  const navigate = useNavigate();

  // ── Modal state ────────────────────────────────────────────
  const [modalOpen,   setModalOpen]   = useState(false);
  const [activeTab,   setActiveTab]   = useState("overview");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [liked,       setLiked]       = useState(false);
  const [allPlaces,   setAllPlaces]   = useState([]);

  // ── Recommendations hook ───────────────────────────────────
  const {
    recommendations,
    aiTips,
    nearbyPlaces,
    loading,
    tipsLoading,
    error,
    loadPlaceRecommendations,
    reset,
  } = useRecommendations();

  // ── Fetch all places once for nearby calculation ───────────
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await getPlaces("all");
        setAllPlaces(data);
      } catch (err) {
        console.error("Failed to fetch all places:", err);
      }
    };
    fetchAll();
  }, []);

  // ── Sync category from router state ───────────────────────
  useEffect(() => {
    if (location.state?.category) {
      setSidebarOpen(false);
    }
  }, [location.state]);

  // ── Close sidebar on desktop resize ───────────────────────
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSidebarOpen]);

  // ── Open modal and load recommendations ───────────────────
  const handleViewDetails = async (place) => {
    setSelectedPlace(place);
    setModalOpen(true);
    setActiveTab("overview");
    setLiked(false);
    reset();

    // Load AI tips + similar + nearby in parallel
    await loadPlaceRecommendations(place, allPlaces);
  };

  // ── Close modal ────────────────────────────────────────────
  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedPlace(null);
    reset();
  };

  // ── Clicking a mini card inside recommendations ────────────
  const handleRecommendedPlaceClick = async (place) => {
    setSelectedPlace(place);
    setActiveTab("overview");
    setLiked(false);
    reset();

    // Load new recommendations for the clicked place
    await loadPlaceRecommendations(place, allPlaces);
  };

  // ── Refresh AI tips ────────────────────────────────────────
  const handleRefreshTips = () => {
    if (selectedPlace) {
      loadPlaceRecommendations(selectedPlace, allPlaces);
    }
  };

  // ── Navigate to chat ───────────────────────────────────────
  const handleChatAbout = (placeName) => {
    navigate("/chat", {
      state: { prompt: `Tell me everything about ${placeName}` },
    });
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">

      {/* ── Left Sidebar ──────────────────────────────────── */}
      <div className="
        hidden md:flex flex-col w-64 shrink-0
        border-r border-gray-100 dark:border-gray-800
        overflow-y-auto bg-white dark:bg-gray-900
      ">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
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

        {/* Scrollable grid area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

            {/* Breadcrumb */}
            <Breadcrumb category={activeCategory} />
            <WeatherBanner
  onSuggestPlaces={async () => {
    try {
      const data = await getWeatherRecommendations("all", 6);
      // Navigate to explore and set active category based on weather
      const topCategory = data.weather?.suitable_categories?.[0] || "all";
      setActiveCategory(topCategory);
      navigate("/explore");
    } catch (err) {
      // Fallback — just navigate to explore
      navigate("/explore");
    }
  }}
/>

            {/* Places grid */}
            <PlacesGrid
              onViewDetails={handleViewDetails}
              onChatAbout={handleChatAbout}
            />

          </div>
        </div>
      </div>

      {/* ── Place Detail Modal ─────────────────────────────── */}
      <PlaceDetailModal
        place={selectedPlace}
        isOpen={modalOpen}
        onClose={handleCloseModal}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        liked={liked}
        onLike={() => setLiked((p) => !p)}
        recommendations={recommendations}
        nearbyPlaces={nearbyPlaces}
        aiTips={aiTips}
        loading={loading}
        tipsLoading={tipsLoading}
        error={error}
        onPlaceClick={handleRecommendedPlaceClick}
        onRefreshTips={handleRefreshTips}
      />

    </div>
  );
};

export default ExplorePage;