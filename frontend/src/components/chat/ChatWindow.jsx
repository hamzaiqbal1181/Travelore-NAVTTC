import { useState, useEffect, useRef, useCallback } from "react";
import { Trash2, Bot, Sparkles } from "lucide-react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { TypingDots, ChatMessageSkeleton } from "../ui/Loader";
import { sendChatMessage } from "../../services/api";
import { saveChatMessage } from "../../services/firebase";
import { useAppContext } from "../../context/AppContext";

// ── Empty State (no messages yet) ─────────────────────────────
const EmptyState = () => (
  <div className="flex flex-col items-center justify-center flex-1 gap-6 py-16 px-4 text-center">
    {/* Icon */}
    <div className="relative">
      <div
        className="
        w-20 h-20 rounded-3xl
        bg-gradient-to-br from-purple-500 to-purple-700
        flex items-center justify-center
        shadow-xl shadow-purple-500/30
      "
      >
        <Bot className="w-10 h-10 text-white" />
      </div>
      <div
        className="
        absolute -top-1 -right-1
        w-7 h-7 rounded-full
        bg-gradient-to-br from-amber-400 to-orange-500
        flex items-center justify-center
        shadow-md
      "
      >
        <Sparkles className="w-3.5 h-3.5 text-white" />
      </div>
    </div>

    {/* Heading */}
    <div className="flex flex-col gap-2">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        Ask me about Lahore!
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
        I know everything about Lahore — places, food, hotels, transport,
        history, and more. Just type your question below.
      </p>
    </div>

    {/* Feature pills */}
    <div className="flex flex-wrap justify-center gap-2">
      {[
        "🕌 Historical Sites",
        "🍛 Food & Restaurants",
        "🏨 Hotels",
        "🗺️ Maps & Routes",
        "☁️ Weather",
        "💰 Budget Tips",
      ].map((tag) => (
        <span
          key={tag}
          className="
            px-3 py-1.5 rounded-full text-xs font-medium
            bg-purple-50 dark:bg-purple-900/20
            text-purple-600 dark:text-purple-400
            border border-purple-100 dark:border-purple-800
          "
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

// ── Main ChatWindow Component ──────────────────────────────────
const ChatWindow = ({ sessionId }) => {
  const { preferences } = useAppContext();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoad, setHistoryLoad] = useState(false);
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);

  // ── Auto scroll to bottom on new message ──────────────────
  const scrollToBottom = useCallback((behavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior, block: "end" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  // ── Format history for API ────────────────────────────────
  const getApiHistory = () =>
    messages
      .filter((m) => !m.error)
      .map((m) => ({ role: m.role, content: m.content }));

  // ── Send message ──────────────────────────────────────────
  const handleSend = async (text) => {
    // 1. Immediately add user message to UI
    const userMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    // 2. Save user message to Firebase
    if (sessionId) {
      saveChatMessage(sessionId, "user", text).catch(console.error);
    }

    try {
      // 3. Send to FastAPI backend
      const data = await sendChatMessage(text, getApiHistory());

      // 4. Build assistant message
      const assistantMessage = {
        role: "assistant",
        content: data.response,
        timestamp: new Date().toISOString(),
        places: data.places || [], // optional place cards
        filtered:  data.filtered || false, // was content filtered by moderation?
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // 5. Save assistant reply to Firebase
      if (sessionId) {
        saveChatMessage(sessionId, "assistant", data.response).catch(
          console.error,
        );
      }
    } catch (err) {
      // 6. Show error message in chat
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: err.message || "Something went wrong. Please try again.",
          timestamp: new Date().toISOString(),
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ── Clear chat ────────────────────────────────────────────
  const handleClear = () => {
    setMessages([]);
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full">
      {/* ── Chat Header ───────────────────────────────────── */}
      <div
        className="
        flex items-center justify-between
        px-5 py-4
        border-b border-gray-100 dark:border-gray-800
        bg-white dark:bg-gray-900
        shrink-0
      "
      >
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="
            w-10 h-10 rounded-xl
            bg-gradient-to-br from-purple-500 to-purple-700
            flex items-center justify-center
            shadow-md shadow-purple-500/20
          "
          >
            <Bot className="w-5 h-5 text-white" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-sm">
              Travelore AI
            </h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-gray-400 dark:text-gray-500">
                Online · Powered by LLaMA3
              </span>
            </div>
          </div>
        </div>

        {/* Clear button */}
        {messages.length > 0 && (
          <button
            onClick={handleClear}
            className="
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg
              text-xs font-medium
              text-gray-500 dark:text-gray-400
              hover:bg-red-50 dark:hover:bg-red-900/20
              hover:text-red-500 dark:hover:text-red-400
              border border-gray-200 dark:border-gray-700
              hover:border-red-200 dark:hover:border-red-800
              transition-all duration-200
            "
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* ── Messages Area ─────────────────────────────────── */}
      <div
        ref={scrollContainerRef}
        className="
          flex-1 overflow-y-auto
          px-4 py-6
          flex flex-col gap-6
          bg-gray-50 dark:bg-gray-950
          scroll-smooth
        "
      >
        {/* Loading chat history */}
        {historyLoad && (
          <div className="flex flex-col gap-6">
            <ChatMessageSkeleton />
            <ChatMessageSkeleton />
          </div>
        )}

        {/* Empty state */}
        {!historyLoad && messages.length === 0 && <EmptyState />}

        {/* Messages */}
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="flex items-end gap-2.5">
            {/* AI Avatar */}
            <div
              className="
              w-8 h-8 rounded-full shrink-0
              bg-gradient-to-br from-purple-500 to-purple-700
              flex items-center justify-center
            "
            >
              <Bot className="w-4 h-4 text-white" />
            </div>

            {/* Typing bubble */}
            <div
              className="
              bg-white dark:bg-gray-800
              border border-gray-100 dark:border-gray-700
              rounded-2xl rounded-bl-sm
              shadow-sm
            "
            >
              <TypingDots />
            </div>
          </div>
        )}

        {/* Invisible anchor for auto-scroll */}
        <div ref={messagesEndRef} />
      </div>

      {/* ── Input Area ────────────────────────────────────── */}
      <div
        className="
        px-4 py-4
        border-t border-gray-100 dark:border-gray-800
        bg-white dark:bg-gray-900
        shrink-0
      "
      >
        <ChatInput
          onSend={handleSend}
          loading={loading}
          disabled={historyLoad}
          showSuggestions={messages.length === 0}
        />
      </div>
    </div>
  );
};

export default ChatWindow;
