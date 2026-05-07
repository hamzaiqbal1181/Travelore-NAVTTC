// ── Spinner ────────────────────────────────────────────────────
// Simple animated ring spinner
export const Spinner = ({ size = "md", className = "" }) => {
  const sizes = {
    sm:  "w-4 h-4 border-2",
    md:  "w-8 h-8 border-2",
    lg:  "w-12 h-12 border-[3px]",
    xl:  "w-16 h-16 border-4",
  };

  return (
    <div
      className={`
        rounded-full
        border-gray-200 dark:border-gray-700
        border-t-purple-600 dark:border-t-purple-400
        animate-spin
        ${sizes[size]}
        ${className}
      `}
    />
  );
};

// ── Full Page Loader ───────────────────────────────────────────
// Used when an entire page is loading
export const PageLoader = ({ message = "Loading..." }) => {
  return (
    <div className="
      fixed inset-0 z-50
      flex flex-col items-center justify-center gap-4
      bg-white/80 dark:bg-gray-950/80
      backdrop-blur-sm
    ">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 rounded-full border-4 border-gray-100 dark:border-gray-800" />
        {/* Spinning ring */}
        <div className="
          absolute inset-0
          rounded-full border-4
          border-transparent border-t-purple-600
          animate-spin
        " />
        {/* Center dot */}
        <div className="
          absolute inset-0 flex items-center justify-center
        ">
          <div className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
        </div>
      </div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse">
        {message}
      </p>
    </div>
  );
};

// ── Inline Loader ──────────────────────────────────────────────
// Used inside buttons or small sections
export const InlineLoader = ({ message = "Loading..." }) => {
  return (
    <div className="flex items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
      <Spinner size="sm" />
      <span className="animate-pulse">{message}</span>
    </div>
  );
};

// ── Skeleton Base ──────────────────────────────────────────────
// Reusable shimmer block
const Skeleton = ({ className = "" }) => (
  <div
    className={`
      rounded-lg bg-gray-200 dark:bg-gray-800
      animate-pulse
      ${className}
    `}
  />
);

// ── Place Card Skeleton ────────────────────────────────────────
// Matches the exact shape of PlaceCard
export const PlaceCardSkeleton = () => {
  return (
    <div className="
      rounded-2xl overflow-hidden
      bg-white dark:bg-gray-900
      border border-gray-100 dark:border-gray-800
      shadow-sm
    ">
      {/* Image area */}
      <Skeleton className="h-48 w-full rounded-none" />

      <div className="p-4 flex flex-col gap-3">
        {/* Category badge */}
        <Skeleton className="h-5 w-20 rounded-full" />

        {/* Title */}
        <Skeleton className="h-5 w-3/4" />

        {/* Location */}
        <Skeleton className="h-4 w-1/2" />

        {/* Description lines */}
        <div className="flex flex-col gap-2 mt-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-4/6" />
        </div>

        {/* Badges row */}
        <div className="flex gap-2 mt-1">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>

        {/* Button */}
        <Skeleton className="h-9 w-full rounded-lg mt-1" />
      </div>
    </div>
  );
};

// ── Places Grid Skeleton ───────────────────────────────────────
// Renders N place card skeletons in a grid
export const PlacesGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PlaceCardSkeleton key={i} />
      ))}
    </div>
  );
};

// ── Chat Message Skeleton ──────────────────────────────────────
// Used while AI is generating a response
export const ChatMessageSkeleton = () => {
  return (
    <div className="flex items-start gap-3">
      {/* Avatar */}
      <Skeleton className="w-8 h-8 rounded-full shrink-0" />

      <div className="flex flex-col gap-2 flex-1 max-w-sm">
        {/* Message bubble lines */}
        <Skeleton className="h-4 w-full  rounded-2xl" />
        <Skeleton className="h-4 w-5/6   rounded-2xl" />
        <Skeleton className="h-4 w-3/4   rounded-2xl" />
      </div>
    </div>
  );
};

// ── Typing Dots ────────────────────────────────────────────────
// 3 animated dots — shown while AI is "thinking"
export const TypingDots = () => {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-purple-400 dark:bg-purple-500"
          style={{
            animation: "typing-bounce 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0);    opacity: 0.4; }
          30%            { transform: translateY(-6px); opacity: 1;   }
        }
      `}</style>
    </div>
  );
};

// ── Default export (most commonly used) ───────────────────────
export default Spinner;