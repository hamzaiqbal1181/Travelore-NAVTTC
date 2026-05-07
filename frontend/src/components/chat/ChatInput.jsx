import { useState, useRef, useEffect } from "react";
import { Send, Mic, X } from "lucide-react";

// ── Suggested Prompts ──────────────────────────────────────────
const suggestions = [
  "Best places to visit in Lahore?",
  "Where should I eat traditional food?",
  "How much does Lahore Fort cost?",
  "What is the weather like today?",
  "Recommend a budget hotel in Lahore",
  "Tell me about Badshahi Mosque",
];

// ── Main Component ─────────────────────────────────────────────
const ChatInput = ({
  onSend,
  disabled = false,
  loading = false,
  showSuggestions = true,
}) => {
  const [input, setInput] = useState("");
  const [showSugg, setShowSugg] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  // ── Auto-resize textarea as user types ────────────────────
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [input]);

  // ── Send message ──────────────────────────────────────────
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || disabled || loading) return;
    onSend(trimmed);
    setInput("");
    setShowSugg(false);
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  // ── Send on Enter (Shift+Enter = new line) ─────────────────
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ── Suggestion click ───────────────────────────────────────
  const handleSuggestion = (text) => {
    onSend(text);
    setShowSugg(false);
  };

  // ── Voice Input (Web Speech API) ──────────────────────────
  const handleVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const hasInput = input.trim().length > 0;

  return (
    <div className="flex flex-col gap-3">
      {/* ── Suggested Prompts ──────────────────────────────── */}
      {showSuggestions && showSugg && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-400 dark:text-gray-500 px-1">
              Suggested questions
            </p>
            <button
              onClick={() => setShowSugg(false)}
              className="
                p-1 rounded text-gray-300 dark:text-gray-600
                hover:text-gray-500 dark:hover:text-gray-400
                transition-colors
              "
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSuggestion(s)}
                disabled={disabled || loading}
                className="
                  px-3 py-1.5 rounded-full
                  text-xs font-medium
                  bg-purple-50 dark:bg-purple-900/20
                  text-purple-600 dark:text-purple-400
                  border border-purple-200 dark:border-purple-800
                  hover:bg-purple-100 dark:hover:bg-purple-900/40
                  hover:border-purple-300 dark:hover:border-purple-700
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200 hover:scale-[1.02]
                "
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Input Box ─────────────────────────────────────── */}
      <div
        className="
        flex items-end gap-2
        p-3 rounded-2xl
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        focus-within:border-purple-400 dark:focus-within:border-purple-600
        focus-within:shadow-md focus-within:shadow-purple-500/10
        transition-all duration-200
        shadow-sm
      "
      >
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled || loading}
          placeholder="Ask me anything about Lahore..."
          rows={1}
          className="
            flex-1 bg-transparent resize-none outline-none
            text-sm text-gray-800 dark:text-gray-100
            placeholder:text-gray-400 dark:placeholder:text-gray-500
            disabled:cursor-not-allowed
            max-h-40 leading-relaxed py-0.5
          "
        />

        {/* ── Action Buttons ──────────────────────────────── */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Clear input */}
          {hasInput && (
            <button
              onClick={() => setInput("")}
              className="
                w-7 h-7 rounded-lg flex items-center justify-center
                text-gray-400 hover:text-gray-600
                dark:hover:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-700
                transition-all duration-200
              "
              aria-label="Clear input"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Voice input */}
          <button
            onClick={handleVoice}
            disabled={disabled || loading}
            className={`
              w-8 h-8 rounded-xl flex items-center justify-center
              transition-all duration-200
              disabled:opacity-40 disabled:cursor-not-allowed
              ${
                isListening
                  ? "bg-red-100 dark:bg-red-900/30 text-red-500 animate-pulse"
                  : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }
            `}
            aria-label={isListening ? "Stop listening" : "Start voice input"}
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!hasInput || disabled || loading}
            className={`
              w-9 h-9 rounded-xl flex items-center justify-center
              font-medium transition-all duration-200
              ${
                hasInput && !disabled && !loading
                  ? "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/30 hover:scale-105 active:scale-95"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
              }
            `}
            aria-label="Send message"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* ── Helper text ────────────────────────────────────── */}
      <p className="text-xs text-center text-gray-400 dark:text-gray-600">
        Press{" "}
        <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-mono text-[10px]">
          Enter
        </kbd>{" "}
        to send &nbsp;·&nbsp;
        <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-mono text-[10px]">
          Shift + Enter
        </kbd>{" "}
        for new line
      </p>
    </div>
  );
};

export default ChatInput;
