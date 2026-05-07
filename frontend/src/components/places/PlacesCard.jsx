import { useState } from "react";
import { MapPin, Clock, ExternalLink, Heart, Share2 } from "lucide-react";
import {
  CategoryBadge,
  RatingBadge,
  FeeBadge,
  SentimentBadge,
} from "../ui/Badge";

// ── Fallback image if place has no image ──────────────────────
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1548013146-72479768bada?w=400&q=80";

// ── Share helper ──────────────────────────────────────────────
const handleShare = async (place) => {
  const text = `Check out ${place.name} in Lahore! Rating: ${place.rating}/5`;
  if (navigator.share) {
    await navigator.share({ title: place.name, text });
  } else {
    await navigator.clipboard.writeText(text);
    alert("Link copied to clipboard!");
  }
};

// ── Main PlaceCard Component ───────────────────────────────────
const PlaceCard = ({ place, onChatAbout }) => {
  const [liked, setLiked] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const {
    name,
    category,
    location,
    description,
    timings,
    entry_fee,
    rating,
    reviews = [],
    image_url,
    coordinates,
  } = place;

  // ── Sentiment from reviews ─────────────────────────────────
  const sentimentPercent =
    reviews.length > 0
      ? Math.round(
          (reviews.filter(
            (r) =>
              r.toLowerCase().includes("amazing") ||
              r.toLowerCase().includes("great") ||
              r.toLowerCase().includes("love") ||
              r.toLowerCase().includes("good") ||
              r.toLowerCase().includes("best") ||
              r.toLowerCase().includes("must") ||
              r.toLowerCase().includes("breathtaking"),
          ).length /
            reviews.length) *
            100,
        )
      : null;

  // ── Open in Google Maps ────────────────────────────────────
  const openInMaps = () => {
    const query = coordinates
      ? `${coordinates.lat},${coordinates.lng}`
      : encodeURIComponent(`${name} Lahore`);
    window.open(`https://maps.google.com/?q=${query}`, "_blank");
  };

  return (
    <div
      className="
      group flex flex-col
      rounded-2xl overflow-hidden
      bg-white dark:bg-gray-900
      border border-gray-100 dark:border-gray-800
      shadow-sm hover:shadow-xl hover:shadow-black/5
      dark:hover:shadow-black/20
      transition-all duration-300 hover:-translate-y-1
    "
    >
      {/* ── Image ─────────────────────────────────────────── */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={imgError ? FALLBACK_IMAGE : image_url || FALLBACK_IMAGE}
          alt={name}
          onError={() => setImgError(true)}
          className="
            w-full h-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Gradient overlay */}
        <div
          className="
          absolute inset-0
          bg-gradient-to-t from-black/50 via-transparent to-transparent
        "
        />

        {/* Category badge — top left */}
        <div className="absolute top-3 left-3">
          <CategoryBadge category={category || "all"} size="sm" />
        </div>

        {/* Action buttons — top right */}
        <div className="absolute top-3 right-3 flex gap-1.5">
          {/* Like */}
          <button
            onClick={() => setLiked((prev) => !prev)}
            className="
              w-8 h-8 rounded-full
              bg-white/90 dark:bg-gray-900/90
              backdrop-blur-sm
              flex items-center justify-center
              shadow-md
              hover:scale-110 transition-transform duration-200
            "
            aria-label="Like place"
          >
            <Heart
              className={`w-4 h-4 transition-colors duration-200 ${
                liked
                  ? "fill-red-500 text-red-500"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            />
          </button>

          {/* Share */}
          <button
            onClick={() => handleShare(place)}
            className="
              w-8 h-8 rounded-full
              bg-white/90 dark:bg-gray-900/90
              backdrop-blur-sm
              flex items-center justify-center
              shadow-md
              hover:scale-110 transition-transform duration-200
            "
            aria-label="Share place"
          >
            <Share2 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Rating — bottom left over image */}
        {rating && (
          <div className="absolute bottom-3 left-3">
            <RatingBadge rating={rating} size="sm" />
          </div>
        )}
      </div>

      {/* ── Card Body ─────────────────────────────────────── */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        {/* Name */}
        <h3
          className="
          font-bold text-gray-800 dark:text-gray-100
          text-base leading-snug
          group-hover:text-purple-600 dark:group-hover:text-purple-400
          transition-colors duration-200
        "
        >
          {name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Description */}
        <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          <p className={expanded ? "" : "line-clamp-2"}>{description}</p>
          {description?.length > 100 && (
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="
                text-purple-500 dark:text-purple-400
                hover:underline font-medium mt-0.5
              "
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* Timings */}
        {timings && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>{timings}</span>
          </div>
        )}

        {/* Badges row */}
        <div className="flex flex-wrap gap-1.5">
          {entry_fee && <FeeBadge fee={entry_fee} size="sm" />}
          {sentimentPercent !== null && (
            <SentimentBadge percentage={sentimentPercent} size="sm" />
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 dark:bg-gray-800 mt-auto" />

        {/* ── Action Buttons ───────────────────────────────── */}
        <div className="flex gap-2 pt-1">
          {/* Open in Maps */}
          <button
            onClick={openInMaps}
            className="
              flex-1 flex items-center justify-center gap-1.5
              px-3 py-2 rounded-lg
              border border-gray-200 dark:border-gray-700
              text-xs font-medium
              text-gray-600 dark:text-gray-400
              hover:bg-gray-50 dark:hover:bg-gray-800
              hover:border-purple-300 dark:hover:border-purple-700
              hover:text-purple-600 dark:hover:text-purple-400
              transition-all duration-200
            "
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View on Map
          </button>

          {/* Ask AI about this place */}
          {onChatAbout && (
            <button
              onClick={() => onChatAbout(name)}
              className="
                flex-1 flex items-center justify-center gap-1.5
                px-3 py-2 rounded-lg
                bg-purple-600 hover:bg-purple-700
                text-white text-xs font-medium
                shadow-md shadow-purple-500/20
                hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-200
              "
            >
              Ask AI
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;
