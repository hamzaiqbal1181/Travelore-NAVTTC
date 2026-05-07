import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import {
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  MessageCircle,
  Compass,
  Map,
  Landmark,
} from "lucide-react";

const navLinks = [
  { path: "/", label: "Home", icon: Landmark },
  { path: "/chat", label: "Chat", icon: MessageCircle },
  { path: "/explore", label: "Explore", icon: Compass },
  { path: "/map", label: "Map", icon: Map },
];

const Navbar = () => {
  const context = useAppContext();

  // Safe fallback (prevents crash if context not ready)
  const darkMode = context?.darkMode ?? false;
  const toggleDarkMode = context?.toggleDarkMode ?? (() => {});

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Add shadow when user scrolls
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50
         bg-white
          backdrop-blur-md
          border-b border-gray-200 dark:border-gray-800
          transition-all duration-300
          ${scrolled ? "shadow-lg shadow-black/5" : ""}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 group">
              <div
                className="
                  w-9 h-9 rounded-xl
                  bg-gradient-to-br from-orange-500 to-orange-700
                  flex items-center justify-center
                  shadow-md shadow-orange-500/30
                  group-hover:scale-110 transition-transform duration-200
                "
              >
                <MapPin className="w-5 h-5 text-white" />
              </div>

              <span
                className="
                  text-xl font-bold
                  bg-gradient-to-r from-orange-600 to-orange-400
                  bg-clip-text text-transparent
                  tracking-tight
                "
              >
                Travelore
              </span>
            </NavLink>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) => `
                    flex items-center gap-1.5 px-4 py-2 rounded-lg
                    text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-orange-600 hover:text-orange-900 dark:hover:text-gray-100"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2">
              {/* Dark Mode */}
              {/* <button
                onClick={toggleDarkMode}
                className="
                  w-9 h-9 rounded-lg flex items-center justify-center
                  text-gray-500 dark:text-gray-400
                  hover:bg-gray-100 dark:hover:bg-gray-800
                  hover:text-gray-900 dark:hover:text-gray-100
                  transition-all duration-200
                "
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button> */}

              {/* CTA */}
              <NavLink
                to="/chat"
                className="
                  hidden md:flex items-center gap-1.5
                  px-4 py-2 rounded-lg text-sm font-medium
                  bg-orange-600 hover:bg-orange-700
                  text-white shadow-md shadow-orange-500/20
                  transition-all duration-200 hover:scale-105
                "
              >
                <MessageCircle className="w-4 h-4" />
                Ask AI
              </NavLink>

              {/* Mobile Toggle */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="
                  md:hidden w-9 h-9 rounded-lg
                  flex items-center justify-center
                  text-gray-500 dark:text-gray-400
                  hover:bg-gray-100 dark:hover:bg-gray-800
                  transition-all duration-200
                "
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}
            bg-white dark:bg-gray-900
            border-t border-gray-100 dark:border-gray-800
          `}
        >
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg
                  text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;

// import { useState, useEffect } from "react";
// import { NavLink, useLocation } from "react-router-dom";
// import { useAppContext } from "../../context/AppContext";
// import {
//   Sun,
//   Moon,
//   Menu,
//   X,
//   MapPin,
//   MessageCircle,
//   Compass,
//   Map,
//   Landmark,
// } from "lucide-react";

// const navLinks = [
//   { path: "/", label: "Home", icon: Landmark },
//   { path: "/chat", label: "Chat", icon: MessageCircle },
//   { path: "/explore", label: "Explore", icon: Compass },
//   { path: "/map", label: "Map", icon: Map },
// ];

// const Navbar = () => {
//   const { darkMode, toggleDarkMode } = useAppContext();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();

//   // ── Close mobile menu on route change ─────────────────────
//   useEffect(() => {
//     setMobileOpen(false);
//   }, [location.pathname]);

//   // ── Add shadow when user scrolls down ─────────────────────
//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <nav
//         className={`
//           fixed top-0 left-0 right-0 z-50
//           bg-white/90 dark:bg-gray-900/90
//           backdrop-blur-md
//           border-b border-gray-200 dark:border-gray-800
//           transition-all duration-300
//           ${scrolled ? "shadow-lg shadow-black/5" : ""}
//         `}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* ── Logo ──────────────────────────────────────── */}
//             <NavLink to="/" className="flex items-center gap-2 group">
//               <div
//                 className="
//                 w-9 h-9 rounded-xl
//                 bg-gradient-to-br from-purple-500 to-purple-700
//                 flex items-center justify-center
//                 shadow-md shadow-purple-500/30
//                 group-hover:scale-110 transition-transform duration-200
//               "
//               >
//                 <MapPin className="w-5 h-5 text-white" />
//               </div>
//               <span
//                 className="
//                 text-xl font-bold
//                 bg-gradient-to-r from-purple-600 to-purple-400
//                 bg-clip-text text-transparent
//                 tracking-tight
//               "
//               >
//                 Travelore
//               </span>
//             </NavLink>

//             {/* ── Desktop Nav Links ─────────────────────────── */}
//             <div className="hidden md:flex items-center gap-1">
//               {navLinks.map(({ path, label, icon: Icon }) => (
//                 <NavLink
//                   key={path}
//                   to={path}
//                   className={({ isActive }) => `
//                     flex items-center gap-1.5 px-4 py-2 rounded-lg
//                     text-sm font-medium transition-all duration-200
//                     ${
//                       isActive
//                         ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
//                         : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
//                     }
//                   `}
//                 >
//                   <Icon className="w-4 h-4" />
//                   {label}
//                 </NavLink>
//               ))}
//             </div>

//             {/* ── Right Side Actions ────────────────────────── */}
//             <div className="flex items-center gap-2">
//               {/* Dark Mode Toggle */}
//               <button
//                 onClick={toggleDarkMode}
//                 className="
//                   w-9 h-9 rounded-lg flex items-center justify-center
//                   text-gray-500 dark:text-gray-400
//                   hover:bg-gray-100 dark:hover:bg-gray-800
//                   hover:text-gray-900 dark:hover:text-gray-100
//                   transition-all duration-200
//                 "
//                 aria-label="Toggle dark mode"
//               >
//                 {darkMode ? (
//                   <Sun className="w-4 h-4" />
//                 ) : (
//                   <Moon className="w-4 h-4" />
//                 )}
//               </button>

//               {/* Chat CTA Button — desktop only */}
//               <NavLink
//                 to="/chat"
//                 className="
//                   hidden md:flex items-center gap-1.5
//                   px-4 py-2 rounded-lg text-sm font-medium
//                   bg-purple-600 hover:bg-purple-700
//                   text-white shadow-md shadow-purple-500/20
//                   transition-all duration-200 hover:scale-105
//                 "
//               >
//                 <MessageCircle className="w-4 h-4" />
//                 Ask AI
//               </NavLink>

//               {/* Mobile Menu Toggle */}
//               <button
//                 onClick={() => setMobileOpen((prev) => !prev)}
//                 className="
//                   md:hidden w-9 h-9 rounded-lg
//                   flex items-center justify-center
//                   text-gray-500 dark:text-gray-400
//                   hover:bg-gray-100 dark:hover:bg-gray-800
//                   transition-all duration-200
//                 "
//                 aria-label="Toggle menu"
//               >
//                 {mobileOpen ? (
//                   <X className="w-5 h-5" />
//                 ) : (
//                   <Menu className="w-5 h-5" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ── Mobile Dropdown Menu ───────────────────────────── */}
//         <div
//           className={`
//             md:hidden overflow-hidden transition-all duration-300 ease-in-out
//             ${mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}
//             bg-white dark:bg-gray-900
//             border-t border-gray-100 dark:border-gray-800
//           `}
//         >
//           <div className="px-4 py-3 space-y-1">
//             {navLinks.map(({ path, label, icon: Icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 className={({ isActive }) => `
//                   flex items-center gap-3 px-4 py-3 rounded-lg
//                   text-sm font-medium transition-all duration-200
//                   ${
//                     isActive
//                       ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
//                       : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
//                   }
//                 `}
//               >
//                 <Icon className="w-4 h-4" />
//                 {label}
//               </NavLink>
//             ))}
//           </div>
//         </div>
//       </nav>

//       {/* ── Spacer so content doesn't hide behind fixed navbar ── */}
//       <div className="h-16" />
//     </>
//   );
// };

// export default Navbar;
