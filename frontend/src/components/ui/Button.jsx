import { Loader2 } from "lucide-react";

// ── Variant & Size Maps ────────────────────────────────────────
const variants = {
  primary: `
    bg-purple-600 hover:bg-purple-700
    text-white
    shadow-md shadow-purple-500/20
    hover:shadow-lg hover:shadow-purple-500/30
  `,
  secondary: `
    bg-gray-100 hover:bg-gray-200
    dark:bg-gray-800 dark:hover:bg-gray-700
    text-gray-700 dark:text-gray-300
  `,
  outline: `
    border border-gray-200 dark:border-gray-700
    hover:border-purple-400 dark:hover:border-purple-600
    bg-transparent hover:bg-purple-50 dark:hover:bg-purple-900/20
    text-gray-700 dark:text-gray-300
    hover:text-purple-600 dark:hover:text-purple-400
  `,
  ghost: `
    bg-transparent
    hover:bg-gray-100 dark:hover:bg-gray-800
    text-gray-600 dark:text-gray-400
    hover:text-gray-900 dark:hover:text-gray-100
  `,
  danger: `
    bg-red-500 hover:bg-red-600
    text-white
    shadow-md shadow-red-500/20
  `,
};

const sizes = {
  sm:   "px-3 py-1.5 text-xs gap-1.5",
  md:   "px-4 py-2   text-sm gap-2",
  lg:   "px-6 py-3   text-base gap-2.5",
  icon: "w-9 h-9",
};

// ── Component ─────────────────────────────────────────────────
const Button = ({
  children,
  variant  = "primary",
  size     = "md",
  loading  = false,
  disabled = false,
  icon,
  iconPosition = "left",
  fullWidth    = false,
  className    = "",
  onClick,
  type = "button",
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center
        font-medium rounded-lg
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2
        dark:focus:ring-offset-gray-900
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${isDisabled
          ? "opacity-50 cursor-not-allowed pointer-events-none"
          : "hover:scale-[1.02] active:scale-[0.98]"
        }
        ${className}
      `}
      {...props}
    >
      {/* Loading Spinner */}
      {loading && (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      )}

      {/* Left Icon */}
      {!loading && icon && iconPosition === "left" && (
        <span className="shrink-0">{icon}</span>
      )}

      {/* Label */}
      {children && (
        <span>{children}</span>
      )}

      {/* Right Icon */}
      {!loading && icon && iconPosition === "right" && (
        <span className="shrink-0">{icon}</span>
      )}
    </button>
  );
};

export default Button;