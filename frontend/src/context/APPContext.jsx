// import { createContext, useContext } from "react";

// const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const value = {
//     // later you will add global state here (chat, user, etc.)
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };

// export const useAppContext = () => useContext(AppContext);

// import { createContext, useContext, useState, useEffect } from "react";

// const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   // ── Dark Mode ──────────────────────────────────────────────
//   const [darkMode, setDarkMode] = useState(() => {
//     // Remember user's last preference from localStorage
//     const saved = localStorage.getItem("travelore-darkmode");
//     return saved ? JSON.parse(saved) : false;
//   });

//   useEffect(() => {
//     // Apply or remove 'dark' class on <html> tag
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//     localStorage.setItem("travelore-darkmode", JSON.stringify(darkMode));
//   }, [darkMode]);

//   const toggleDarkMode = () => setDarkMode((prev) => !prev);

//   // ── Sidebar (mobile toggle) ────────────────────────────────
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const toggleSidebar = () => setSidebarOpen((prev) => !prev);

//   // ── User Preferences ──────────────────────────────────────
//   const [preferences, setPreferences] = useState({
//     budget: "medium", // low | medium | high
//     language: "en", // en | ur
//     category: "all", // all | historical | food | hotels | parks | shopping
//   });

//   const updatePreference = (key, value) => {
//     setPreferences((prev) => ({ ...prev, [key]: value }));
//   };

//   // ── Active Category Filter (Explore page) ─────────────────
//   const [activeCategory, setActiveCategory] = useState("all");

//   // ── Global value passed to all components ─────────────────
//   const value = {
//     darkMode,
//     toggleDarkMode,
//     sidebarOpen,
//     toggleSidebar,
//     setSidebarOpen,
//     preferences,
//     updatePreference,
//     activeCategory,
//     setActiveCategory,
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };

// export const useAppContext = () => useContext(AppContext);
import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ── Dark Mode ──────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("travelore-darkmode");

    if (saved !== null) {
      return JSON.parse(saved);
    }

    // 👉 Fallback to system preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("travelore-darkmode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // ── Sidebar (mobile toggle) ────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  // ── User Preferences ──────────────────────────────────────
  const [preferences, setPreferences] = useState({
    budget: "medium",
    language: "en",
    category: "all",
  });

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  // ── Active Category Filter ────────────────────────────────
  const [activeCategory, setActiveCategory] = useState("all");

  // ── Context Value ─────────────────────────────────────────
  const value = {
    darkMode,
    toggleDarkMode,
    sidebarOpen,
    toggleSidebar,
    setSidebarOpen,
    preferences,
    updatePreference,
    activeCategory,
    setActiveCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
