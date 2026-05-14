import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import {
  X,
  Landmark,
  UtensilsCrossed,
  Hotel,
  TreePine,
  ShoppingBag,
  LayoutGrid,
  Wallet,
  Languages,
  MessageCircle,
  Map,
} from "lucide-react";

// ── Filter Options ─────────────────────────────────────────────
const categories = [
  { value: "all", label: "All Places", icon: LayoutGrid },
  { value: "historical", label: "Historical", icon: Landmark },
  { value: "food", label: "Food & Eats", icon: UtensilsCrossed },
  { value: "hotels", label: "Hotels", icon: Hotel },
  { value: "parks", label: "Parks", icon: TreePine },
  { value: "shopping", label: "Shopping", icon: ShoppingBag },
];

const budgets = [
  { value: "low", label: "Budget", desc: "Under Rs. 500" },
  { value: "medium", label: "Mid", desc: "Rs. 500 – 2000" },
  { value: "high", label: "Premium", desc: "Rs. 2000+" },
];

// const languages = [
//   { value: "en", label: "English", flag: "🇬🇧" },
//   { value: "ur", label: "اردو", flag: "🇵🇰" },
// ];

// ── Reusable Section Header ────────────────────────────────────
const SectionLabel = ({ children }) => (
  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
    {children}
  </p>
);

const Sidebar = () => {
  const {
    sidebarOpen,
    setSidebarOpen,
    preferences,
    updatePreference,
    activeCategory,
    setActiveCategory,
  } = useAppContext();

  const navigate = useNavigate();

  const handleCategoryClick = (value) => {
    setActiveCategory(value);
    setSidebarOpen(false);
    navigate("/explore");
  };

  return (
    <>
      {/* ── Mobile Backdrop ───────────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-white backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar Panel ─────────────────────────────────────── */}
      <aside
        className={`
          fixed top-16 left-0 z-40 h-[calc(100vh-4rem)]
          w-72 bg-white 
          border-r border-gray-200 dark:border-gray-800
          flex flex-col overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:h-auto md:z-auto
          shadow-xl md:shadow-none
        `}
      >
        {/* ── Sidebar Header (mobile only) ──────────────────── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 md:hidden">
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            Filters
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="
              w-8 h-8 rounded-lg flex items-center justify-center
              text-gray-400 hover:text-orange-700 dark:hover:text-orange-200
              hover:bg-orange-100 dark:hover:bg-orange-800
              transition-colors duration-200
            "
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Sidebar Content ───────────────────────────────── */}
        <div className="flex flex-col gap-7 p-5">
          {/* ── Categories ──────────────────────────────────── */}
          <section>
            <SectionLabel>Browse by Category</SectionLabel>
            <div className="flex flex-col gap-1">
              {categories.map(({ value, label, icon: Icon }) => {
                const isActive = activeCategory === value;
                return (
                  <button
                    key={value}
                    onClick={() => handleCategoryClick(value)}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg
                      text-sm font-medium text-left w-full
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
                          : "text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-orange-500 hover:text-gray-900 dark:hover:text-gray-100"
                      }
                    `}
                  >
                    <Icon
                      className={`w-4 h-4 ${isActive ? "text-orange-500" : "text-gray-400"}`}
                    />
                    {label}
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Divider ─────────────────────────────────────── */}
          <div className="h-px bg-gray-100 dark:bg-gray-800" />

          {/* ── Budget ──────────────────────────────────────── */}
          <section>
            <SectionLabel>Budget Range</SectionLabel>
            <div className="flex flex-col gap-2">
              {budgets.map(({ value, label, desc }) => {
                const isActive = preferences.budget === value;
                return (
                  <button
                    key={value}
                    onClick={() => updatePreference("budget", value)}
                    className={`
                      flex items-center justify-between
                      px-3 py-2.5 rounded-lg border text-sm
                      transition-all duration-200 text-left
                      ${
                        isActive
                          ? "border-orange-400 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-600"
                          : "border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-700"
                      }
                    `}
                  >
                    <span
                      className={`font-medium ${isActive ? "text-orange-600 dark:text-orange-400" : "text-gray-700 dark:text-gray-300"}`}
                    >
                      {label}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Divider ─────────────────────────────────────── */}
          {/* <div className="h-px bg-gray-100 dark:bg-gray-800" /> */}

          {/* ── Language ────────────────────────────────────── */}
          {/* <section>
            <SectionLabel>Language</SectionLabel>
            <div className="flex gap-2">
              {languages.map(({ value, label, flag }) => {
                const isActive = preferences.language === value;
                return (
                  <button
                    key={value}
                    onClick={() => updatePreference("language", value)}
                    className={`
                      flex-1 flex items-center justify-center gap-2
                      px-3 py-2.5 rounded-lg border text-sm font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "border-purple-400 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 dark:border-purple-600"
                          : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-purple-300 dark:hover:border-purple-700"
                      }
                    `}
                  >
                    <span>{flag}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </section> */}

          {/* ── Divider ─────────────────────────────────────── */}
          <div className="h-px bg-gray-100 dark:bg-gray-800" />

          {/* ── Quick Actions ────────────────────────────────── */}
          <section>
            <SectionLabel>Quick Actions</SectionLabel>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  navigate("/chat");
                  setSidebarOpen(false);
                }}
                className="
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  bg-orange-400 hover:bg-orange-600
                  text-white text-sm font-medium
                  transition-all duration-200 hover:scale-[1.02]
                  shadow-md shadow-orange-500/20
                "
              >
                <MessageCircle className="w-4 h-4" />
                Ask AI Assistant
              </button>
              <button
                onClick={() => {
                  navigate("/map");
                  setSidebarOpen(false);
                }}
                className="
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  border border-gray-200 dark:border-gray-700
                  text-gray-600 dark:text-gray-400
                  hover:bg-orange-400 dark:hover:bg-orange-600
                  text-sm font-medium
                  transition-all duration-200
                "
              >
                <Map className="w-4 h-4" />
                View Map
              </button>
            </div>
          </section>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
