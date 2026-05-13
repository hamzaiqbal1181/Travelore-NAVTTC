import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Info, X } from "lucide-react";
import ChatWindow from "../components/chat/ChatWindow";
import Sidebar from "../components/layout/Sidebar";
import { useAppContext } from "../context/AppContext";
import WeatherBanner from "../components/weather/WeatherBanner";

// ── Generate a simple session ID ──────────────────────────────
const generateSessionId = () =>
  `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

// ── Tips panel (collapsible on mobile) ────────────────────────
const TipsPanel = ({ onClose }) => {
  const tips = [
    { emoji: "🕌", tip: "Ask about historical places like Lahore Fort or Badshahi Mosque" },
    { emoji: "🍛", tip: "Find the best food spots and traditional Pakistani cuisine"       },
    { emoji: "🏨", tip: "Get hotel recommendations by budget or area"                     },
    { emoji: "🗺️", tip: "Ask for directions or areas to explore"                          },
    { emoji: "☁️", tip: "Ask about weather before planning your visit"                    },
    { emoji: "💰", tip: "Compare entry fees and find free attractions"                    },
    { emoji: "📅", tip: "Ask about timings and best time to visit"                        },
  ];

  return (
    <div className="
      flex flex-col h-full
      bg-white dark:bg-gray-900
      border-l border-gray-100 dark:border-gray-800
    ">
      {/* Header */}
      <div className="
        flex items-center justify-between
        px-5 py-4
        border-b border-gray-100 dark:border-gray-800
        shrink-0
      ">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-purple-500" />
          <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-100">
            Tips & Ideas
          </h3>
        </div>
        <button
          onClick={onClose}
          className="
            w-7 h-7 rounded-lg flex items-center justify-center
            text-gray-400 hover:text-gray-700 dark:hover:text-gray-200
            hover:bg-gray-100 dark:hover:bg-gray-800
            transition-colors duration-200 lg:hidden
          "
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tips list */}
      <div className="flex flex-col gap-2 p-4 overflow-y-auto flex-1">
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">
          Try asking the AI about:
        </p>
        {tips.map(({ emoji, tip }, i) => (
          <div
            key={i}
            className="
              flex items-start gap-3 p-3 rounded-xl
              bg-gray-50 dark:bg-gray-800/50
              border border-gray-100 dark:border-gray-800
            "
          >
            <span className="text-lg shrink-0">{emoji}</span>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              {tip}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div className="
        px-4 py-3 mx-4 mb-4 rounded-xl
        bg-purple-50 dark:bg-purple-900/20
        border border-purple-100 dark:border-purple-800
      ">
        <p className="text-xs text-purple-600 dark:text-purple-400 leading-relaxed">
          💡 The AI remembers your conversation — ask follow-up questions naturally!
        </p>
      </div>
    </div>
  );
};

// ── Main ChatPage ──────────────────────────────────────────────
const ChatPage = () => {
  const location                      = useLocation();
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const [sessionId]                   = useState(generateSessionId);
  const [showTips, setShowTips]       = useState(false);
  const chatWindowRef                 = useRef(null);

  // ── Handle pre-filled prompt from PlaceCard / PlacesGrid ──
  // When user clicks "Ask AI" on a place card, they arrive
  // here with location.state.prompt already set
  useEffect(() => {
    if (location.state?.prompt && chatWindowRef.current) {
      chatWindowRef.current.sendMessage(location.state.prompt);
      // Clear state so it doesn't re-fire on back-navigation
      window.history.replaceState({}, "");
    }
  }, [location.state]);

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">

      {/* ── Left Sidebar (filters) ─────────────────────────── */}
      <div className="hidden md:block w-64 shrink-0 border-r border-gray-100 dark:border-gray-800 overflow-y-auto">
        <Sidebar />
      </div>

      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden">
          <Sidebar />
        </div>
      )}

      {/* ── Main Chat Area ─────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0">

        {/* ── Page sub-header ──────────────────────────────── */}
        <div className="
          flex items-center justify-between
          px-4 py-3
          bg-white dark:bg-gray-900
          border-b border-gray-100 dark:border-gray-800
          shrink-0
        ">
          {/* Left: mobile sidebar toggle + title */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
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

            <div>
              <h1 className="font-semibold text-gray-800 dark:text-gray-100 text-sm">
                AI Chat
              </h1>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Ask anything about Lahore
              </p>
            </div>
          </div>

          {/* Right: tips toggle */}
          <button
            onClick={() => setShowTips((prev) => !prev)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              text-xs font-medium border
              transition-all duration-200
              ${showTips
                ? "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400"
                : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
              }
            `}
          >
            <Info className="w-3.5 h-3.5" />
            Tips
          </button>
        </div>

        {/* ── Chat + Tips layout ────────────────────────────── */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
<div className="px-4 pt-3">
  <WeatherBanner compact={true} />
</div>
          {/* ChatWindow */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <ChatWindow
              ref={chatWindowRef}
              sessionId={sessionId}
            />
          </div>

          {/* Tips panel — desktop always visible, mobile toggleable */}
          {showTips && (
            <div className="
              w-72 shrink-0 hidden lg:block
              border-l border-gray-100 dark:border-gray-800
              overflow-hidden
            ">
              <TipsPanel onClose={() => setShowTips(false)} />
            </div>
          )}

          {/* Tips panel — mobile full overlay */}
          {showTips && (
            <div className="
              lg:hidden
              absolute inset-0 z-50 top-[calc(4rem+3.25rem)]
              bg-white dark:bg-gray-900
            ">
              <TipsPanel onClose={() => setShowTips(false)} />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ChatPage;
