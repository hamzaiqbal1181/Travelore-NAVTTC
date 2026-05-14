import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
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
  LogOut,
  LogIn,
  User,
  ChevronDown,
} from "lucide-react";

const navLinks = [
  { path: "/", label: "Home", icon: Landmark },
  { path: "/chat", label: "Chat", icon: MessageCircle },
  { path: "/explore", label: "Explore", icon: Compass },
  { path: "/map", label: "Map", icon: Map },
];

// ── User Avatar ────────────────────────────────────────────────
const UserAvatar = ({ user, size = "sm" }) => {
  const sizes = { sm: "w-8 h-8 text-xs", lg: "w-10 h-10 text-sm" };

  // Show photo if Google login
  if (user?.photoURL) {
    return (
      <img
        src={user.photoURL}
        alt={user.displayName || "User"}
        className={`${sizes[size]} rounded-full object-cover ring-2 ring-orange-500/30`}
      />
    );
  }

  // Show initials
  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || "U";

  return (
    <div
      className={`
      ${sizes[size]} rounded-full shrink-0
      bg-gradient-to-br from-orange-500 to-orange-600
      flex items-center justify-center
      text-white font-bold ring-2 ring-orange-500/30
    `}
    >
      {initials}
    </div>
  );
};

// ── User Dropdown Menu ─────────────────────────────────────────
const UserDropdown = ({ user, onLogout, onClose }) => {
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div
      ref={dropdownRef}
      className="
        absolute right-0 top-full mt-2 z-50
        w-64 rounded-2xl overflow-hidden
        bg-white
        border border-gray-100 dark:border-gray-800
        shadow-xl shadow-black/10
      "
    >
      {/* User info header */}
      <div
        className="
        flex items-center gap-3 px-4 py-4
        border-b border-gray-100 dark:border-gray-800
        bg-orange-300
      "
      >
        <UserAvatar user={user} size="lg" />
        <div className="flex flex-col min-w-0">
          {user?.displayName && (
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
              {user.displayName}
            </p>
          )}
          <p className="text-xs text-white truncate">
            {user?.email}
          </p>
          <span
            className="
            mt-1 inline-flex items-center
            px-2 py-0.5 rounded-full
            bg-orange-400
            text-white
            text-[10px] font-semibold w-fit
          "
          >
            ✓ Signed In
          </span>
        </div>
      </div>

      {/* Menu items */}
      <div className="p-2">
        <button
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="
            w-full flex items-center gap-3
            px-3 py-2.5 rounded-xl
            text-sm font-medium text-left
            text-red-500 dark:text-red-400
            hover:bg-red-50 dark:hover:bg-red-900/20
            transition-colors duration-200
          "
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

// ── Main Navbar ────────────────────────────────────────────────
const Navbar = () => {
  const { darkMode, toggleDarkMode, user, handleLogout, authLoading } =
    useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoutClick = async () => {
    await handleLogout();
    navigate("/auth");
  };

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
            {/* ── Logo ────────────────────────────────────── */}
            <NavLink to="/" className="flex items-center gap-2 group">
              <div
                className="
                w-9 h-9 rounded-xl
                bg-gradient-to-br from-orange-500 to-orange-600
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
                bg-clip-text text-transparent tracking-tight
              "
              >
                Travelore
              </span>
            </NavLink>

            {/* ── Desktop Nav Links ────────────────────────── */}
            <div className="hidden md:flex items-center gap-10">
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
                        : "text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-600 hover:text-gray-900 dark:hover:text-gray-100"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </NavLink>
              ))}
            </div>
            

            {/* ── Right Side ───────────────────────────────── */}
            <div className="flex items-center gap-2">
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
              {/* Dark mode toggle */}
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

              

              {/* ── Auth Section ─────────────────────────── */}
              {authLoading ? (
                // Skeleton while Firebase loads
                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-orange-700 animate-pulse" />
              ) : user ? (
                // ── Logged in — show avatar + dropdown ────
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="
                      flex items-center gap-2 px-2 py-1.5 rounded-xl
                      hover:bg-orange-100 dark:hover:bg-orange-600
                      transition-all duration-200
                    "
                  >
                    <UserAvatar user={user} size="sm" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 max-w-[100px] truncate">
                      {user.displayName || user.email?.split("@")[0]}
                    </span>
                    <ChevronDown
                      className={`
                      w-4 h-4 text-gray-400
                      transition-transform duration-200
                      ${dropdownOpen ? "rotate-180" : ""}
                    `}
                    />
                  </button>

                  {dropdownOpen && (
                    <UserDropdown
                      user={user}
                      onLogout={handleLogoutClick}
                      onClose={() => setDropdownOpen(false)}
                    />
                  )}
                </div>
              ) : (
                // ── Logged out — show Sign In button ──────
                <NavLink
                  to="/auth"
                  className="
                    hidden md:flex items-center gap-1.5
                    px-4 py-2 rounded-lg text-sm font-medium
                    bg-orange-500 hover:bg-orange-600
                    text-white shadow-md shadow-orange-500/20
                    transition-all duration-200 hover:scale-105
                  "
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </NavLink>
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="
                  md:hidden w-9 h-9 rounded-lg
                  flex items-center justify-center
                  text-gray-500 dark:text-gray-400
                  hover:bg-orange-400 dark:hover:bg-orange-600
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

        {/* ── Mobile Dropdown ───────────────────────────────── */}
        <div
          className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}
          bg-white 
          border-t border-gray-100 dark:border-gray-800
        `}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {/* Nav links */}
            {navLinks.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg
                  text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
                      : "text-gray-600 dark:text-gray-400 hover:bg-orange-400 dark:hover:bg-orange-600"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}

            {/* Mobile auth section */}
            <div className="mt-2 pt-3 border-t border-gray-100 dark:border-gray-800">
              {user ? (
                // Logged in mobile
                <div className="flex flex-col gap-2">
                  {/* User info */}
                  <div className="flex items-center gap-3 px-4 py-2">
                    <UserAvatar user={user} size="sm" />
                    <div className="flex flex-col min-w-0">
                      {user.displayName && (
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">
                          {user.displayName}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* Sign out button */}
                  <button
                    onClick={handleLogoutClick}
                    className="
                      flex items-center gap-3 px-4 py-3 rounded-lg
                      text-sm font-medium
                      text-red-500 dark:text-red-400
                      hover:bg-red-50 dark:hover:bg-red-900/20
                      transition-colors duration-200
                    "
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                // Logged out mobile
                <NavLink
                  to="/auth"
                  className="
                    flex items-center justify-center gap-2
                    px-4 py-3 rounded-xl mx-1
                    bg-orange-500 hover:bg-orange-600
                    text-white text-sm font-semibold
                    transition-colors duration-200
                  "
                >
                  <LogIn className="w-4 h-4" />
                  Sign In to Travelore
                </NavLink>
              )}
            </div>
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
//   const context = useAppContext();

//   // Safe fallback (prevents crash if context not ready)
//   const darkMode = context?.darkMode ?? false;
//   const toggleDarkMode = context?.toggleDarkMode ?? (() => {});

//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation();

//   // Close mobile menu on route change
//   useEffect(() => {
//     setMobileOpen(false);
//   }, [location.pathname]);

//   // Add shadow when user scrolls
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
//          bg-white
//           backdrop-blur-md
//           border-b border-gray-200 dark:border-gray-800
//           transition-all duration-300
//           ${scrolled ? "shadow-lg shadow-black/5" : ""}
//         `}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <NavLink to="/" className="flex items-center gap-2 group">
//               <div
//                 className="
//                   w-9 h-9 rounded-xl
//                   bg-gradient-to-br from-orange-500 to-orange-700
//                   flex items-center justify-center
//                   shadow-md shadow-orange-500/30
//                   group-hover:scale-110 transition-transform duration-200
//                 "
//               >
//                 <MapPin className="w-5 h-5 text-white" />
//               </div>

//               <span
//                 className="
//                   text-xl font-bold
//                   bg-gradient-to-r from-orange-600 to-orange-400
//                   bg-clip-text text-transparent
//                   tracking-tight
//                 "
//               >
//                 Travelore
//               </span>
//             </NavLink>

//             {/* Desktop Nav */}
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
//                         ? "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
//                         : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-orange-600 hover:text-orange-900 dark:hover:text-gray-100"
//                     }
//                   `}
//                 >
//                   <Icon className="w-4 h-4" />
//                   {label}
//                 </NavLink>
//               ))}
//             </div>

//             {/* Right Side */}
//             <div className="flex items-center gap-2">
//               {/* Dark Mode */}
//               {/* <button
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
//               </button> */}

//               {/* CTA */}
//               <NavLink
//                 to="/chat"
//                 className="
//                   hidden md:flex items-center gap-1.5
//                   px-4 py-2 rounded-lg text-sm font-medium
//                   bg-orange-600 hover:bg-orange-700
//                   text-white shadow-md shadow-orange-500/20
//                   transition-all duration-200 hover:scale-105
//                 "
//               >
//                 <MessageCircle className="w-4 h-4" />
//                 Ask AI
//               </NavLink>

//               {/* Mobile Toggle */}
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

//         {/* Mobile Menu */}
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

//       {/* Spacer */}
//       <div className="h-16" />
//     </>
//   );
// };

// export default Navbar;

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
