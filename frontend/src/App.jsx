import {
  // BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AppProvider, useAppContext } from "./context/AppContext";
import Navbar from "./components/layout/Navbar";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import ExplorePage from "./pages/ExplorePage";
import MapPage from "./pages/MapPage";
import AuthPage from "./pages/AuthPage";
import { Spinner } from "./components/ui/Loader";

// ── Protected Route ────────────────────────────────────────────
// Redirects to /auth if user is not logged in
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, authLoading } = useAppContext();

  // Wait for Firebase to confirm auth state
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            {/* Outer ring */}
            <div className="w-16 h-16 rounded-full border-4 border-gray-100 dark:border-gray-800" />
            {/* Spinning ring */}
            <div
              className="
              absolute inset-0 rounded-full border-4
              border-transparent border-t-purple-600
              animate-spin
            "
            />
            {/* Center dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
            </div>
          </div>
          <p className="text-sm text-gray-400 dark:text-gray-500 animate-pulse">
            Loading Travelore...
          </p>
        </div>
      </div>
    );
  }

  // Not logged in — redirect to auth
  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

// ── Guest Route ────────────────────────────────────────────────
// Redirects to / if user is already logged in
// Prevents logged-in users from seeing the auth page
const GuestRoute = ({ children }) => {
  const { isLoggedIn, authLoading } = useAppContext();

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Spinner size="lg" />
      </div>
    );
  }

  // Already logged in — redirect to home
  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// ── App Shell ──────────────────────────────────────────────────
// Navbar is shown on all routes EXCEPT /auth
const AppShell = () => {
  const { isLoggedIn, authLoading } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Show Navbar only when logged in */}
      {!authLoading && isLoggedIn && <Navbar />}

      <Routes>
        {/* ── Public route — Auth page ──────────────────── */}
        <Route
          path="/auth"
          element={
            <GuestRoute>
              <AuthPage />
            </GuestRoute>
          }
        />

        {/* ── Protected routes ──────────────────────────── */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <ExplorePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <MapPage />
            </ProtectedRoute>
          }
        />

        {/* ── Catch all — redirect to home ──────────────── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

// ── Root App ───────────────────────────────────────────────────
const App = () => {
  return (
    <AppProvider>
      
        <AppShell />
     
    </AppProvider>
  );
};

export default App;
// import { Routes, Route } from "react-router-dom";
// import { AppProvider } from "./context/AppContext";
// import Navbar from "./components/layout/Navbar";
// import HomePage from "./pages/HomePage";
// import ChatPage from './pages/ChatPage'
// import ExplorePage from "./pages/ExplorePage";
// import MapPage from "./pages/MapPage";

// function App() {
//   return (
//     <AppProvider>
//       <h1 className="text-2xl text-red-500">TAILWIND TEST</h1>
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
//         <Navbar />
//         <main>
//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             <Route path="/chat" element={<ChatPage />} />
//             <Route path="/explore" element={<ExplorePage />} />
//             <Route path="/map" element={<MapPage />} />
//           </Routes>
//         </main>
//       </div>
//     </AppProvider>
//   );
// }

// export default App;
{
  /* <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section> */
}
//     </>
//   );
// }

// export default App;
