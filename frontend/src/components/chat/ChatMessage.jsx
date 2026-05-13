import { useState } from "react";
import { MapPin, Copy, Check, Bot, User } from "lucide-react";
import { CategoryBadge, RatingBadge, FeeBadge } from "../ui/Badge";

// ── Place Card embedded inside AI message ─────────────────────
const InlinePlaceCard = ({ place }) => (
  <div
    className="
    mt-3 rounded-xl overflow-hidden
    border border-purple-100 dark:border-purple-900/50
    bg-white dark:bg-gray-900
    shadow-sm
  "
  >
    {/* Place image if available */}
    {place.image_url && (
      <img
        src={place.image_url}
        alt={place.name}
        className="w-full h-32 object-cover"
      />
    )}

    <div className="p-3 flex flex-col gap-2">
      {/* Name + category */}
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-sm text-gray-800 dark:text-gray-100">
          {place.name}
        </p>
        {place.category && (
          <CategoryBadge category={place.category} size="sm" />
        )}
      </div>

      {/* Location */}
      {place.location && (
        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <MapPin className="w-3 h-3 shrink-0" />
          {place.location}
        </div>
      )}

      {/* Badges row */}
      <div className="flex flex-wrap gap-1.5">
        {place.rating && <RatingBadge rating={place.rating} size="sm" />}
        {place.entry_fee && <FeeBadge fee={place.entry_fee} size="sm" />}
      </div>
    </div>
  </div>
);

// ── Copy Button ────────────────────────────────────────────────
const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="
        opacity-0 group-hover:opacity-100
        p-1.5 rounded-md
        text-gray-400 hover:text-gray-600
        dark:text-gray-500 dark:hover:text-gray-300
        hover:bg-gray-100 dark:hover:bg-gray-800
        transition-all duration-200
      "
      aria-label="Copy message"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
};

// ── Timestamp formatter ────────────────────────────────────────
const formatTime = (timestamp) => {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// ── Main ChatMessage Component ─────────────────────────────────
const ChatMessage = ({ message }) => {
  const {
    role, // 'user' | 'assistant'
    content, // message text
    timestamp, // ISO string or Date
    places, // optional array of place objects to show as cards
    error, // boolean — did this message fail?
  } = message;

  const isUser = role === "user";
  const isAssistant = role === "assistant";

  return (
    <div
      className={`
        flex items-end gap-2.5 group
        ${isUser ? "flex-row-reverse" : "flex-row"}
      `}
    >
      {/* ── Avatar ──────────────────────────────────────────── */}
      <div
        className={`
          w-8 h-8 rounded-full shrink-0
          flex items-center justify-center
          shadow-sm
          ${
            isUser
              ? "bg-purple-600"
              : "bg-gradient-to-br from-purple-500 to-purple-700"
          }
        `}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>

      {/* ── Bubble + Meta ────────────────────────────────────── */}
      <div
        className={`
          flex flex-col gap-1 max-w-[75%]
          ${isUser ? "items-end" : "items-start"}
        `}
      >
        {/* Sender label */}
        <p className="text-xs font-medium text-gray-400 dark:text-gray-500 px-1">
          {isUser ? "You" : "Travelore AI"}
        </p>

        {/* Message bubble */}
        <div
          className={`
            relative px-4 py-3 rounded-2xl text-sm leading-relaxed
            ${
              isUser
                ? `
                bg-purple-600 text-white
                rounded-br-sm
                shadow-md shadow-purple-500/20
              `
                : `
                bg-white dark:bg-gray-800
                text-gray-800 dark:text-gray-100
                border border-gray-100 dark:border-gray-700
                rounded-bl-sm
                shadow-sm
              `
            }
            ${
              error
                ? "border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                : ""
            }
          `}
        >
          {/* Message text — preserve line breaks */}
          <p className="whitespace-pre-wrap break-words">{content}</p>
          {/* Filtered/restricted message — special styling */}
          {message.filtered && (
            <div
              className="
    flex items-center gap-2 mt-2 px-3 py-1.5 rounded-lg
    bg-amber-50 dark:bg-amber-900/20
    border border-amber-200 dark:border-amber-800
  "
            >
              <span className="text-sm">🗺️</span>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                Lahore-only mode active
              </p>
            </div>
          )}
          {/* Embedded place cards (AI only) */}
          {isAssistant && places?.length > 0 && (
            <div className="flex flex-col gap-2 mt-2">
              {places.map((place, i) => (
                <InlinePlaceCard key={i} place={place} />
              ))}
            </div>
          )}
        </div>

        {/* ── Timestamp + Copy ──────────────────────────────── */}
        <div
          className={`
            flex items-center gap-1 px-1
            ${isUser ? "flex-row-reverse" : "flex-row"}
          `}
        >
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {formatTime(timestamp)}
          </span>

          {/* Copy button — only on assistant messages */}
          {isAssistant && !error && <CopyButton text={content} />}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
