import { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal, X, AlertCircle, Sparkles } from "lucide-react";
import PlaceCard from "./PlacesCard";
import { PlacesGridSkeleton } from "../ui/Loader";
import { useAppContext } from "../../context/AppContext";
import { getPlaces } from "../../services/api";

// ── Category Tabs ──────────────────────────────────────────────
const categories = [
  { value: "all",        label: "All"        },
  { value: "historical", label: "Historical" },
  { value: "food",       label: "Food"       },
  { value: "hotels",     label: "Hotels"     },
  { value: "parks",      label: "Parks"      },
  { value: "shopping",   label: "Shopping"   },
];

// ── Sort Options ───────────────────────────────────────────────
const sortOptions = [
  { value: "default", label: "Default"       },
  { value: "rating",  label: "Highest Rated" },
  { value: "name",    label: "A → Z"         },
  { value: "free",    label: "Free Entry"    },
];

// ── Error State ────────────────────────────────────────────────
const ErrorState = ({ onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
    <div className="
      w-14 h-14 rounded-2xl
      bg-red-50 dark:bg-red-900/20
      flex items-center justify-center
    ">
      <AlertCircle className="w-7 h-7 text-red-400" />
    </div>
    <div className="flex flex-col gap-1">
      <p className="font-semibold text-gray-700 dark:text-gray-300">
        Failed to load places
      </p>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        Make sure your backend is running
      </p>
    </div>
    <button
      onClick={onRetry}
      className="
        px-4 py-2 rounded-lg text-sm font-medium
        bg-purple-600 hover:bg-purple-700
        text-white transition-colors duration-200
      "
    >
      Try Again
    </button>
  </div>
);

// ── Empty Search State ─────────────────────────────────────────
const EmptySearch = ({ query, onClear }) => (
  <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
    <div className="text-5xl">🔍</div>
    <div className="flex flex-col gap-1">
      <p className="font-semibold text-gray-700 dark:text-gray-300">
        No results for "{query}"
      </p>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        Try a different keyword or browse by category
      </p>
    </div>
    <button
      onClick={onClear}
      className="
        px-4 py-2 rounded-lg text-sm font-medium
        border border-gray-200 dark:border-gray-700
        text-gray-600 dark:text-gray-400
        hover:bg-gray-50 dark:hover:bg-gray-800
        transition-colors duration-200
      "
    >
      Clear Search
    </button>
  </div>
);

// ── AI Recommendation Banner ───────────────────────────────────
// Shown at top of grid to hint users about the AI feature
const AIHintBanner = ({ onDismiss }) => (
  <div className="
    flex items-center gap-3
    px-4 py-3 rounded-xl
    bg-gradient-to-r from-purple-50 to-purple-100/50
    dark:from-purple-900/20 dark:to-purple-900/10
    border border-purple-100 dark:border-purple-900/40
  ">
    <div className="
      w-8 h-8 rounded-lg shrink-0
      bg-purple-100 dark:bg-purple-900/30
      flex items-center justify-center
    ">
      <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
        AI Recommendations Enabled
      </p>
      <p className="text-xs text-purple-500 dark:text-purple-400 mt-0.5">
        Click any place card to get AI travel tips, similar places, nearby spots and budget breakdown
      </p>
    </div>
    <button
      onClick={onDismiss}
      className="
        text-purple-400 hover:text-purple-600
        dark:text-purple-500 dark:hover:text-purple-300
        shrink-0 transition-colors duration-200
      "
    >
      <X className="w-4 h-4" />
    </button>
  </div>
);

// ── Main PlacesGrid ────────────────────────────────────────────
const PlacesGrid = ({ onViewDetails, onChatAbout }) => {
  const { activeCategory, setActiveCategory } = useAppContext();

  const [places,      setPlaces]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy,      setSortBy]      = useState("default");
  const [showSort,    setShowSort]    = useState(false);
  const [showBanner,  setShowBanner]  = useState(true);

  // ── Fetch places ───────────────────────────────────────────
  const fetchPlaces = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await getPlaces(activeCategory);
      setPlaces(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, [activeCategory]);

  // ── Filter + Sort ──────────────────────────────────────────
  const filteredPlaces = useMemo(() => {
    let result = [...places];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(q)        ||
          p.description?.toLowerCase().includes(q) ||
          p.location?.toLowerCase().includes(q)    ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name?.localeCompare(b.name));
    } else if (sortBy === "free") {
      result.sort((a) =>
        a.entry_fee?.toLowerCase() === "free" ? -1 : 1
      );
    }

    return result;
  }, [places, searchQuery, sortBy]);

  return (
    <div className="flex flex-col gap-5">

      {/* ── AI Hint Banner ────────────────────────────────── */}
      {showBanner && !loading && !error && (
        <AIHintBanner onDismiss={() => setShowBanner(false)} />
      )}

      {/* ── Search + Sort Bar ──────────────────────────────── */}
      <div className="flex items-center gap-3">

        {/* Search */}
        <div className="
          flex-1 flex items-center gap-2.5
          px-4 py-2.5 rounded-xl
          bg-white dark:bg-gray-900
          border border-gray-200 dark:border-gray-700
          focus-within:border-purple-400 dark:focus-within:border-purple-600
          focus-within:shadow-md focus-within:shadow-purple-500/10
          transition-all duration-200 shadow-sm
        ">
          <Search className="w-4 h-4 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search places, food, hotels..."
            className="
              flex-1 bg-transparent outline-none
              text-sm text-gray-800 dark:text-gray-100
              placeholder:text-gray-400 dark:placeholder:text-gray-500
            "
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <button
            onClick={() => setShowSort((p) => !p)}
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-xl
              border text-sm font-medium
              transition-all duration-200 shadow-sm
              ${showSort
                ? "border-purple-400 dark:border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400"
                : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-purple-300 dark:hover:border-purple-700"
              }
            `}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Sort</span>
          </button>

          {/* Sort dropdown */}
          {showSort && (
            <div className="
              absolute right-0 top-full mt-2 z-10
              w-44 rounded-xl overflow-hidden
              bg-white dark:bg-gray-900
              border border-gray-100 dark:border-gray-800
              shadow-xl shadow-black/10
            ">
              {sortOptions.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => { setSortBy(value); setShowSort(false); }}
                  className={`
                    w-full text-left px-4 py-2.5 text-sm
                    transition-colors duration-150
                    ${sortBy === value
                      ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Category Tabs ──────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => {
              setActiveCategory(value);
              setSearchQuery("");
            }}
            className={`
              px-4 py-2 rounded-full text-sm font-medium
              whitespace-nowrap transition-all duration-200 shrink-0
              ${activeCategory === value
                ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400"
              }
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Results count + clear sort ─────────────────────── */}
      {!loading && !error && (
        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredPlaces.length === 0
              ? "No places found"
              : `${filteredPlaces.length} place${filteredPlaces.length !== 1 ? "s" : ""} found`
            }
          </p>
          {sortBy !== "default" && (
            <button
              onClick={() => setSortBy("default")}
              className="text-xs text-purple-500 hover:underline"
            >
              Clear sort
            </button>
          )}
        </div>
      )}

      {/* ── Content ────────────────────────────────────────── */}
      {loading ? (
        <PlacesGridSkeleton count={6} />

      ) : error ? (
        <ErrorState onRetry={fetchPlaces} />

      ) : filteredPlaces.length === 0 ? (
        <EmptySearch
          query={searchQuery}
          onClear={() => setSearchQuery("")}
        />

      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaces.map((place, i) => (
            <PlaceCard
              key={place.id || i}
              place={place}
              onChatAbout={onChatAbout}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default PlacesGrid;
// import { useState, useEffect, useMemo } from "react";
// import { Search, SlidersHorizontal, X, AlertCircle } from "lucide-react";
// import PlaceCard from "./PlacesCard";
// import { PlacesGridSkeleton } from "../ui/Loader";
// import { useAppContext } from "../../context/AppContext";
// import { getPlaces } from "../../services/api";
// import { useNavigate } from "react-router-dom";

// // ── Category Tab Bar ───────────────────────────────────────────
// const categories = [
//   { value: "all",        label: "All"        },
//   { value: "historical", label: "Historical" },
//   { value: "food",       label: "Food"       },
//   { value: "hotels",     label: "Hotels"     },
//   { value: "parks",      label: "Parks"      },
//   { value: "shopping",   label: "Shopping"   },
// ];

// // ── Sort Options ───────────────────────────────────────────────
// const sortOptions = [
//   { value: "default",  label: "Default"       },
//   { value: "rating",   label: "Highest Rated" },
//   { value: "name",     label: "A → Z"         },
//   { value: "free",     label: "Free Entry"    },
// ];

// // ── Error State ────────────────────────────────────────────────
// const ErrorState = ({ onRetry }) => (
//   <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
//     <div className="
//       w-14 h-14 rounded-2xl
//       bg-red-50 dark:bg-red-900/20
//       flex items-center justify-center
//     ">
//       <AlertCircle className="w-7 h-7 text-red-400" />
//     </div>
//     <div className="flex flex-col gap-1">
//       <p className="font-semibold text-gray-700 dark:text-gray-300">
//         Failed to load places
//       </p>
//       <p className="text-sm text-gray-400 dark:text-gray-500">
//         Make sure your backend is running
//       </p>
//     </div>
//     <button
//       onClick={onRetry}
//       className="
//         px-4 py-2 rounded-lg text-sm font-medium
//         bg-purple-600 hover:bg-purple-700
//         text-white transition-colors duration-200
//       "
//     >
//       Try Again
//     </button>
//   </div>
// );

// // ── Empty Search State ─────────────────────────────────────────
// const EmptySearch = ({ query, onClear }) => (
//   <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
//     <div className="text-5xl">🔍</div>
//     <div className="flex flex-col gap-1">
//       <p className="font-semibold text-gray-700 dark:text-gray-300">
//         No results for "{query}"
//       </p>
//       <p className="text-sm text-gray-400 dark:text-gray-500">
//         Try a different keyword or browse by category
//       </p>
//     </div>
//     <button
//       onClick={onClear}
//       className="
//         px-4 py-2 rounded-lg text-sm font-medium
//         border border-gray-200 dark:border-gray-700
//         text-gray-600 dark:text-gray-400
//         hover:bg-gray-50 dark:hover:bg-gray-800
//         transition-colors duration-200
//       "
//     >
//       Clear Search
//     </button>
//   </div>
// );

// // ── Main PlacesGrid Component ──────────────────────────────────
// const PlacesGrid = () => {
//   const { activeCategory, setActiveCategory } = useAppContext();
//   const navigate = useNavigate();

//   const [places,      setPlaces]      = useState([]);
//   const [loading,     setLoading]     = useState(true);
//   const [error,       setError]       = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [sortBy,      setSortBy]      = useState("default");
//   const [showSort,    setShowSort]    = useState(false);

//   // ── Fetch places from API ──────────────────────────────────
//   const fetchPlaces = async () => {
//     setLoading(true);
//     setError(false);
//     try {
//       const data = await getPlaces(activeCategory);
//       setPlaces(data);
//     } catch (err) {
//       console.error(err);
//       setError(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Re-fetch when category changes
//   useEffect(() => {
//     fetchPlaces();
//   }, [activeCategory]);

//   // ── Filter + Sort (client-side) ────────────────────────────
//   const filteredPlaces = useMemo(() => {
//     let result = [...places];

//     // Search filter
//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       result = result.filter(
//         (p) =>
//           p.name?.toLowerCase().includes(q)        ||
//           p.description?.toLowerCase().includes(q) ||
//           p.location?.toLowerCase().includes(q)    ||
//           p.tags?.some((t) => t.toLowerCase().includes(q))
//       );
//     }

//     // Sort
//     if (sortBy === "rating") {
//       result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
//     } else if (sortBy === "name") {
//       result.sort((a, b) => a.name?.localeCompare(b.name));
//     } else if (sortBy === "free") {
//       result.sort((a) => (a.entry_fee?.toLowerCase() === "free" ? -1 : 1));
//     }

//     return result;
//   }, [places, searchQuery, sortBy]);

//   // ── Navigate to chat with pre-filled prompt ────────────────
//   const handleChatAbout = (placeName) => {
//     navigate("/chat", { state: { prompt: `Tell me everything about ${placeName}` } });
//   };

//   return (
//     <div className="flex flex-col gap-6">

//       {/* ── Search + Sort Bar ──────────────────────────────── */}
//       <div className="flex items-center gap-3">

//         {/* Search input */}
//         <div className="
//           flex-1 flex items-center gap-2.5
//           px-4 py-2.5 rounded-xl
//           bg-white dark:bg-gray-900
//           border border-gray-200 dark:border-gray-700
//           focus-within:border-purple-400 dark:focus-within:border-purple-600
//           focus-within:shadow-md focus-within:shadow-purple-500/10
//           transition-all duration-200 shadow-sm
//         ">
//           <Search className="w-4 h-4 text-gray-400 shrink-0" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search places, food, hotels..."
//             className="
//               flex-1 bg-transparent outline-none
//               text-sm text-gray-800 dark:text-gray-100
//               placeholder:text-gray-400 dark:placeholder:text-gray-500
//             "
//           />
//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery("")}
//               className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           )}
//         </div>

//         {/* Sort dropdown */}
//         <div className="relative">
//           <button
//             onClick={() => setShowSort((prev) => !prev)}
//             className={`
//               flex items-center gap-2 px-4 py-2.5 rounded-xl
//               border text-sm font-medium
//               transition-all duration-200 shadow-sm
//               ${showSort
//                 ? "border-purple-400 dark:border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400"
//                 : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-purple-300 dark:hover:border-purple-700"
//               }
//             `}
//           >
//             <SlidersHorizontal className="w-4 h-4" />
//             <span className="hidden sm:inline">Sort</span>
//           </button>

//           {/* Dropdown */}
//           {showSort && (
//             <div className="
//               absolute right-0 top-full mt-2 z-10
//               w-44 rounded-xl overflow-hidden
//               bg-white dark:bg-gray-900
//               border border-gray-100 dark:border-gray-800
//               shadow-xl shadow-black/10
//             ">
//               {sortOptions.map(({ value, label }) => (
//                 <button
//                   key={value}
//                   onClick={() => { setSortBy(value); setShowSort(false); }}
//                   className={`
//                     w-full text-left px-4 py-2.5 text-sm
//                     transition-colors duration-150
//                     ${sortBy === value
//                       ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-medium"
//                       : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
//                     }
//                   `}
//                 >
//                   {label}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ── Category Tabs ──────────────────────────────────── */}
//       <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
//         {categories.map(({ value, label }) => (
//           <button
//             key={value}
//             onClick={() => {
//               setActiveCategory(value);
//               setSearchQuery("");
//             }}
//             className={`
//               px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
//               transition-all duration-200 shrink-0
//               ${activeCategory === value
//                 ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
//                 : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 hover:text-purple-600 dark:hover:text-purple-400"
//               }
//             `}
//           >
//             {label}
//           </button>
//         ))}
//       </div>

//       {/* ── Results Count ──────────────────────────────────── */}
//       {!loading && !error && (
//         <div className="flex items-center justify-between">
//           <p className="text-sm text-gray-500 dark:text-gray-400">
//             {filteredPlaces.length === 0
//               ? "No places found"
//               : `${filteredPlaces.length} place${filteredPlaces.length !== 1 ? "s" : ""} found`
//             }
//           </p>
//           {sortBy !== "default" && (
//             <button
//               onClick={() => setSortBy("default")}
//               className="text-xs text-purple-500 hover:underline"
//             >
//               Clear sort
//             </button>
//           )}
//         </div>
//       )}

//       {/* ── Content ────────────────────────────────────────── */}
//       {loading ? (
//         <PlacesGridSkeleton count={6} />
//       ) : error ? (
//         <ErrorState onRetry={fetchPlaces} />
//       ) : filteredPlaces.length === 0 ? (
//         <EmptySearch
//           query={searchQuery}
//           onClear={() => setSearchQuery("")}
//         />
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredPlaces.map((place, i) => (
//             <PlaceCard
//               key={place.id || i}
//               place={place}
//               onChatAbout={handleChatAbout}
//             />
//           ))}
//         </div>
//       )}

//     </div>
//   );
// };

// export default PlacesGrid;