// ── Variant Map ───────────────────────────────────────────────
const variants = {
  default: `
    bg-gray-100 dark:bg-gray-800
    text-gray-600 dark:text-gray-400
  `,
  purple: `
    bg-purple-100 dark:bg-purple-900/30
    text-purple-600 dark:text-purple-400
  `,
  green: `
    bg-green-100 dark:bg-green-900/30
    text-green-600 dark:text-green-400
  `,
  red: `
    bg-red-100 dark:bg-red-900/30
    text-red-500 dark:text-red-400
  `,
  yellow: `
    bg-yellow-100 dark:bg-yellow-900/30
    text-yellow-600 dark:text-yellow-500
  `,
  blue: `
    bg-blue-100 dark:bg-blue-900/30
    text-blue-600 dark:text-blue-400
  `,
  gold: `
    bg-amber-100 dark:bg-amber-900/30
    text-amber-600 dark:text-amber-400
  `,
};

const sizes = {
  sm: "px-2    py-0.5 text-xs  gap-1",
  md: "px-2.5  py-1   text-xs  gap-1.5",
  lg: "px-3    py-1.5 text-sm  gap-2",
};

// ── Category → Color mapping ───────────────────────────────────
// So PlaceCard can just pass category and get correct color auto
const categoryColorMap = {
  historical: "purple",
  food:       "yellow",
  hotels:     "blue",
  parks:      "green",
  shopping:   "gold",
  all:        "default",
};

// ── Sentiment → Color mapping ──────────────────────────────────
const sentimentColorMap = (percentage) => {
  if (percentage >= 70) return "green";
  if (percentage >= 40) return "yellow";
  return "red";
};

// ── Main Component ────────────────────────────────────────────
const Badge = ({
  children,
  variant  = "default",
  size     = "md",
  icon,
  dot      = false,
  className = "",
}) => {
  return (
    <span
      className={`
        inline-flex items-center justify-center
        font-medium rounded-full
        whitespace-nowrap
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {/* Optional dot indicator */}
      {dot && (
        <span
          className={`
            w-1.5 h-1.5 rounded-full shrink-0
            ${variant === "green"  ? "bg-green-500"  : ""}
            ${variant === "red"    ? "bg-red-500"    : ""}
            ${variant === "yellow" ? "bg-yellow-500" : ""}
            ${variant === "purple" ? "bg-purple-500" : ""}
            ${variant === "blue"   ? "bg-blue-500"   : ""}
            ${variant === "gold"   ? "bg-amber-500"  : ""}
            ${variant === "default"? "bg-gray-400"   : ""}
          `}
        />
      )}

      {/* Optional icon */}
      {icon && (
        <span className="shrink-0">{icon}</span>
      )}

      {children}
    </span>
  );
};

// ── Helper: Category Badge ─────────────────────────────────────
// Usage: <CategoryBadge category="historical" />
export const CategoryBadge = ({ category, size = "md" }) => {
  const label   = category.charAt(0).toUpperCase() + category.slice(1);
  const variant = categoryColorMap[category] || "default";

  return (
    <Badge variant={variant} size={size} dot>
      {label}
    </Badge>
  );
};

// ── Helper: Sentiment Badge ────────────────────────────────────
// Usage: <SentimentBadge percentage={92} />
export const SentimentBadge = ({ percentage, size = "md" }) => {
  const variant = sentimentColorMap(percentage);
  const label   =
    percentage >= 70 ? "Highly Recommended" :
    percentage >= 40 ? "Mixed Reviews"      :
                       "Needs Improvement";

  return (
    <Badge variant={variant} size={size} dot>
      😊 {percentage}% — {label}
    </Badge>
  );
};

// ── Helper: Rating Badge ───────────────────────────────────────
// Usage: <RatingBadge rating={4.8} />
export const RatingBadge = ({ rating, size = "md" }) => {
  const variant =
    rating >= 4.5 ? "green"  :
    rating >= 3.5 ? "yellow" :
                    "red";

  return (
    <Badge variant={variant} size={size}>
      ⭐ {rating}/5
    </Badge>
  );
};

// ── Helper: Entry Fee Badge ────────────────────────────────────
// Usage: <FeeBadge fee="Free" /> or <FeeBadge fee="Rs. 500" />
export const FeeBadge = ({ fee, size = "md" }) => {
  const isFree  = fee?.toLowerCase() === "free";
  const variant = isFree ? "green" : "default";

  return (
    <Badge variant={variant} size={size}>
      🎟️ {fee}
    </Badge>
  );
};

export default Badge;