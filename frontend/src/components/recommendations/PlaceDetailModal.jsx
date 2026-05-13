import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  MapPin,
  Clock,
  ExternalLink,
  MessageCircle,
  Heart,
  Share2,
  ChevronRight,
  Star,
  Tag,
} from "lucide-react";
import {
  CategoryBadge,
  RatingBadge,
  FeeBadge,
  SentimentBadge,
} from "../ui/Badge";
import RecommendationPanel from "./RecommendationPanel";
import { Spinner } from "../ui/Loader";

// ── Star Rating Display ────────────────────────────────────────
const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array(full)
        .fill(0)
        .map((_, i) => (
          <span key={`f${i}`} className="text-amber-400 text-sm">
            ★
          </span>
        ))}
      {half && <span className="text-amber-300 text-sm">★</span>}
      {Array(empty)
        .fill(0)
        .map((_, i) => (
          <span
            key={`e${i}`}
            className="text-gray-300 dark:text-gray-600 text-sm"
          >
            ★
          </span>
        ))}
      <span className="ml-1.5 text-sm font-bold text-gray-700 dark:text-gray-300">
        {rating}
      </span>
    </div>
  );
};

// ── Review Card ────────────────────────────────────────────────
const ReviewCard = ({ review, index }) => {
  const avatarColors = [
    "from-purple-400 to-purple-600",
    "from-blue-400 to-blue-600",
    "from-amber-400 to-amber-600",
    "from-green-400 to-green-600",
    "from-pink-400 to-pink-600",
  ];

  const names = ["Ali R.", "Sara K.", "Ahmed M.", "Fatima N.", "Usman T."];

  return (
    <div
      className="
      flex flex-col gap-2 p-3 rounded-xl
      bg-gray-50 dark:bg-gray-800/50
      border border-gray-100 dark:border-gray-800
    "
    >
      <div className="flex items-center gap-2">
        <div
          className={`
          w-7 h-7 rounded-full shrink-0
          bg-gradient-to-br ${avatarColors[index % avatarColors.length]}
          flex items-center justify-center
          text-white text-xs font-bold
        `}
        >
          {names[index % names.length][0]}
        </div>
        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
          {names[index % names.length]}
        </span>
        <div className="flex items-center gap-0.5 ml-auto">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <span key={i} className="text-amber-400 text-xs">
                ★
              </span>
            ))}
        </div>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
        "{review}"
      </p>
    </div>
  );
};

// ── Image Gallery ──────────────────────────────────────────────
const ImageGallery = ({ place }) => {
  const fallback =
    "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80";

  return (
    <div className="relative h-72 sm:h-80 overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        src={place.image_url || fallback}
        alt={place.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = fallback;
        }}
      />

      {/* Gradient overlay */}
      <div
        className="
        absolute inset-0
        bg-gradient-to-t from-black/70 via-black/20 to-transparent
      "
      />

      {/* Bottom info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            {/* Category */}
            <CategoryBadge category={place.category || "all"} size="sm" />
            {/* Name */}
            <h2 className="text-2xl font-bold text-white leading-tight">
              {place.name}
            </h2>
            {/* Location */}
            <div className="flex items-center gap-1.5 text-white/80 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              {place.location}
            </div>
          </div>

          {/* Rating */}
          {place.rating && (
            <div
              className="
              px-3 py-2 rounded-xl shrink-0
              bg-white/20 backdrop-blur-sm border border-white/30
              flex flex-col items-center gap-0.5
            "
            >
              <span className="text-xl font-bold text-white">
                {place.rating}
              </span>
              <span className="text-xs text-white/70">/ 5.0</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Info Strip ─────────────────────────────────────────────────
const InfoStrip = ({ place }) => (
  <div
    className="
    flex items-center gap-3 flex-wrap
    px-5 py-3
    bg-gray-50 dark:bg-gray-800/50
    border-b border-gray-100 dark:border-gray-800
  "
  >
    {place.rating && <RatingBadge rating={place.rating} />}
    {place.entry_fee && <FeeBadge fee={place.entry_fee} />}
    {place.timings && (
      <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
        <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
        {place.timings}
      </div>
    )}
  </div>
);

// ── Tags Row ───────────────────────────────────────────────────
const TagsRow = ({ tags }) => {
  if (!tags?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="
            flex items-center gap-1
            px-2.5 py-1 rounded-full
            bg-gray-100 dark:bg-gray-800
            text-xs text-gray-500 dark:text-gray-400
            border border-gray-200 dark:border-gray-700
          "
        >
          <Tag className="w-3 h-3" />
          {tag}
        </span>
      ))}
    </div>
  );
};

// ── Action Buttons ─────────────────────────────────────────────
const ActionButtons = ({ place, onChat, liked, onLike }) => {
  const openMaps = () => {
    const q = place.coordinates
      ? `${place.coordinates.lat},${place.coordinates.lng}`
      : encodeURIComponent(`${place.name} Lahore`);
    window.open(`https://maps.google.com/?q=${q}`, "_blank");
  };

  const handleShare = async () => {
    const text = `Check out ${place.name} in Lahore! ⭐ ${place.rating}/5 — ${place.entry_fee}`;
    if (navigator.share) {
      await navigator.share({ title: place.name, text });
    } else {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* Ask AI */}
      <button
        onClick={onChat}
        className="
          flex-1 flex items-center justify-center gap-2
          px-4 py-2.5 rounded-xl
          bg-purple-600 hover:bg-purple-700
          text-white text-sm font-semibold
          shadow-lg shadow-purple-500/20
          transition-all duration-200 hover:scale-[1.02]
        "
      >
        <MessageCircle className="w-4 h-4" />
        Ask AI About This
      </button>

      {/* Google Maps */}
      <button
        onClick={openMaps}
        className="
          flex items-center gap-1.5 px-4 py-2.5 rounded-xl
          border border-gray-200 dark:border-gray-700
          text-gray-600 dark:text-gray-400 text-sm font-medium
          hover:border-purple-300 dark:hover:border-purple-700
          hover:text-purple-600 dark:hover:text-purple-400
          transition-all duration-200
        "
      >
        <ExternalLink className="w-4 h-4" />
        Maps
      </button>

      {/* Like */}
      <button
        onClick={onLike}
        className="
          w-10 h-10 rounded-xl flex items-center justify-center
          border border-gray-200 dark:border-gray-700
          hover:border-red-300 dark:hover:border-red-700
          transition-all duration-200 hover:scale-110
        "
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            liked ? "fill-red-500 text-red-500" : "text-gray-400"
          }`}
        />
      </button>

      {/* Share */}
      <button
        onClick={handleShare}
        className="
          w-10 h-10 rounded-xl flex items-center justify-center
          border border-gray-200 dark:border-gray-700
          hover:border-purple-300 dark:hover:border-purple-700
          text-gray-400 hover:text-purple-500
          transition-all duration-200 hover:scale-110
        "
      >
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  );
};

// ── Tab Bar ────────────────────────────────────────────────────
const tabs = [
  { id: "overview", label: "Overview" },
  { id: "reviews", label: "Reviews" },
  { id: "recommendations", label: "AI Picks" },
];

const TabBar = ({ activeTab, onTabChange }) => (
  <div
    className="
    flex border-b border-gray-100 dark:border-gray-800
    bg-white dark:bg-gray-900
    sticky top-0 z-10
  "
  >
    {tabs.map(({ id, label }) => (
      <button
        key={id}
        onClick={() => onTabChange(id)}
        className={`
          flex-1 py-3 text-sm font-medium
          border-b-2 transition-all duration-200
          ${
            activeTab === id
              ? "border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400"
              : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }
        `}
      >
        {label}
      </button>
    ))}
  </div>
);

// ── Main PlaceDetailModal ──────────────────────────────────────
const PlaceDetailModal = ({
  place,
  isOpen,
  onClose,
  activeTab,
  onTabChange,
  liked,
  onLike,
  recommendations,
  nearbyPlaces,
  aiTips,
  loading,
  tipsLoading,
  error,
  onPlaceClick,
  onRefreshTips,
}) => {
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  // ── Close on Escape key ────────────────────────────────────
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // ── Prevent body scroll when modal is open ─────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ── Close on backdrop click ────────────────────────────────
  const handleBackdropClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleChatAbout = () => {
    onClose();
    navigate("/chat", {
      state: { prompt: `Tell me everything about ${place.name} in Lahore` },
    });
  };

  if (!isOpen || !place) return null;

  // ── Sentiment from reviews ─────────────────────────────────
  const sentimentPercent =
    place.reviews?.length > 0
      ? Math.round(
          (place.reviews.filter((r) =>
            [
              "amazing",
              "great",
              "love",
              "good",
              "best",
              "must",
              "breathtaking",
              "excellent",
            ].some((w) => r.toLowerCase().includes(w)),
          ).length /
            place.reviews.length) *
            100,
        )
      : null;

  return (
    <div
      ref={overlayRef}
      onClick={handleBackdropClick}
      className="
        fixed inset-0 z-[100]
        bg-black/60 backdrop-blur-sm
        flex items-end sm:items-center justify-center
        p-0 sm:p-4
        animate-in fade-in duration-200
      "
    >
      <div
        ref={contentRef}
        className="
          w-full sm:max-w-5xl
          bg-white dark:bg-gray-900
          rounded-t-3xl sm:rounded-3xl
          overflow-hidden
          shadow-2xl shadow-black/30
          max-h-[95vh] sm:max-h-[90vh]
          flex flex-col
          animate-in slide-in-from-bottom-4 duration-300
        "
      >
        {/* ── Modal Header ──────────────────────────────── */}
        <div
          className="
          flex items-center justify-between
          px-5 py-3
          border-b border-gray-100 dark:border-gray-800
          shrink-0
        "
        >
          {/* Drag handle (mobile) */}
          <div
            className="
            sm:hidden absolute left-1/2 -translate-x-1/2 top-3
            w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600
          "
          />

          <div className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600" />
            <span className="text-xs text-gray-400 dark:text-gray-500">
              Place Details
            </span>
          </div>

          <button
            onClick={onClose}
            className="
              w-8 h-8 rounded-lg flex items-center justify-center
              text-gray-400 hover:text-gray-700 dark:hover:text-gray-200
              hover:bg-gray-100 dark:hover:bg-gray-800
              transition-all duration-200
            "
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Two column layout on desktop ──────────────── */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* ── Left — Place Details ─────────────────────── */}
          <div className="flex flex-col flex-1 min-w-0 overflow-y-auto">
            {/* Hero image */}
            <ImageGallery place={place} />

            {/* Info strip */}
            <InfoStrip place={place} />

            {/* Tab bar */}
            <TabBar activeTab={activeTab} onTabChange={onTabChange} />

            {/* Tab content */}
            <div className="flex flex-col gap-5 p-5">
              {/* ── Overview Tab ────────────────────────── */}
              {activeTab === "overview" && (
                <>
                  {/* Action buttons */}
                  <ActionButtons
                    place={place}
                    onChat={handleChatAbout}
                    liked={liked}
                    onLike={onLike}
                  />

                  {/* Description */}
                  <div className="flex flex-col gap-2">
                    <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
                      About
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {place.description || "No description available."}
                    </p>
                  </div>

                  {/* Tags */}
                  <TagsRow tags={place.tags} />

                  {/* Sentiment */}
                  {sentimentPercent !== null && (
                    <div className="flex flex-col gap-2">
                      <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
                        Visitor Sentiment
                      </h3>
                      <SentimentBadge percentage={sentimentPercent} />

                      {/* Sentiment bar */}
                      <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                        <div
                          className={`
                            h-full rounded-full transition-all duration-700
                            ${
                              sentimentPercent >= 70
                                ? "bg-green-500"
                                : sentimentPercent >= 40
                                  ? "bg-yellow-400"
                                  : "bg-red-400"
                            }
                          `}
                          style={{ width: `${sentimentPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ── Reviews Tab ─────────────────────────── */}
              {activeTab === "reviews" && (
                <div className="flex flex-col gap-3">
                  {place.reviews?.length > 0 ? (
                    <>
                      {/* Overall rating */}
                      <div
                        className="
                        flex items-center gap-4 p-4 rounded-xl
                        bg-gray-50 dark:bg-gray-800/50
                        border border-gray-100 dark:border-gray-800
                      "
                      >
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-4xl font-bold text-gray-800 dark:text-gray-100">
                            {place.rating}
                          </span>
                          <StarRating rating={place.rating} />
                          <span className="text-xs text-gray-400">
                            {place.reviews.length} reviews
                          </span>
                        </div>
                        <div className="flex-1">
                          {[5, 4, 3, 2, 1].map((star) => {
                            const count = Math.floor(Math.random() * 8) + 1;
                            const width = `${(count / 10) * 100}%`;
                            return (
                              <div
                                key={star}
                                className="flex items-center gap-2 mb-1"
                              >
                                <span className="text-xs text-gray-400 w-2">
                                  {star}
                                </span>
                                <Star className="w-3 h-3 text-amber-400 shrink-0" />
                                <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-amber-400"
                                    style={{ width }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Review list */}
                      {place.reviews.map((review, i) => (
                        <ReviewCard key={i} review={review} index={i} />
                      ))}
                    </>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-8">
                      No reviews yet
                    </p>
                  )}
                </div>
              )}

              {/* ── AI Picks Tab (mobile only) ───────────── */}
              {activeTab === "recommendations" && (
                <RecommendationPanel
                  place={place}
                  recommendations={recommendations}
                  nearbyPlaces={nearbyPlaces}
                  aiTips={aiTips}
                  loading={loading}
                  tipsLoading={tipsLoading}
                  error={error}
                  onPlaceClick={onPlaceClick}
                  onRefreshTips={onRefreshTips}
                />
              )}
            </div>
          </div>

          {/* ── Right — Recommendation Panel (desktop) ───── */}
          <div
            className="
            hidden lg:flex flex-col
            w-80 shrink-0
            border-l border-gray-100 dark:border-gray-800
            overflow-y-auto p-5
            bg-gray-50/50 dark:bg-gray-950/50
          "
          >
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-5">
              AI Recommendations
            </h3>
            <RecommendationPanel
              place={place}
              recommendations={recommendations}
              nearbyPlaces={nearbyPlaces}
              aiTips={aiTips}
              loading={loading}
              tipsLoading={tipsLoading}
              error={error}
              onPlaceClick={onPlaceClick}
              onRefreshTips={onRefreshTips}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetailModal;
