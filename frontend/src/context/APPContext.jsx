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
//

import { createContext, useContext, useState, useEffect } from "react";
import { onAuthChange, logout } from "../services/firebase";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ── Dark Mode ──────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("travelore-darkmode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("travelore-darkmode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // ── Sidebar ────────────────────────────────────────────────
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

  // ── Active Category ────────────────────────────────────────
  const [activeCategory, setActiveCategory] = useState("all");

  // ── Auth State ─────────────────────────────────────────────
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); // true until Firebase responds

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthChange((firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // ── Global value ───────────────────────────────────────────
  const value = {
    // Dark mode
    darkMode,
    toggleDarkMode,

    // Sidebar
    sidebarOpen,
    toggleSidebar,
    setSidebarOpen,

    // Preferences
    preferences,
    updatePreference,

    // Category filter
    activeCategory,
    setActiveCategory,

    // Auth
    user,
    authLoading,
    handleLogout,
    isLoggedIn: !!user,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
