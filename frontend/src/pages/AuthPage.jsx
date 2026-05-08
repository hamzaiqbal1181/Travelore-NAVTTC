import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Globe,
  ArrowRight,
  Loader2,
} from "lucide-react";
import {
  loginWithEmail,
  registerWithEmail,
  loginWithGoogle,
} from "../services/firebase";

// ── Input Field Component ──────────────────────────────────────
const InputField = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  rightElement,
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
      {label}
    </label>
    <div
      className={`
      flex items-center gap-3
      px-4 py-3 rounded-xl
      bg-gray-50 dark:bg-gray-800
      border transition-all duration-200
      ${
        error
          ? "border-red-400 dark:border-red-600"
          : "border-gray-200 dark:border-gray-700 focus-within:border-purple-400 dark:focus-within:border-purple-600 focus-within:shadow-md focus-within:shadow-purple-500/10"
      }
    `}
    >
      {Icon && <Icon className="w-4 h-4 text-gray-400 shrink-0" />}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          flex-1 bg-transparent outline-none
          text-sm text-gray-800 dark:text-gray-100
          placeholder:text-gray-400 dark:placeholder:text-gray-500
        "
      />
      {rightElement}
    </div>
    {error && (
      <p className="text-xs text-red-500 dark:text-red-400 px-1">{error}</p>
    )}
  </div>
);

// ── Google Button ──────────────────────────────────────────────
const GoogleButton = ({ onClick, loading }) => (
  <button
    onClick={onClick}
    disabled={loading}
    className="
      w-full flex items-center justify-center gap-3
      px-4 py-3 rounded-xl
      bg-white dark:bg-gray-800
      border border-gray-200 dark:border-gray-700
      hover:border-purple-300 dark:hover:border-purple-700
      hover:bg-gray-50 dark:hover:bg-gray-700
      text-sm font-medium text-gray-700 dark:text-gray-300
      shadow-sm transition-all duration-200
      disabled:opacity-50 disabled:cursor-not-allowed
      hover:scale-[1.01] active:scale-[0.99]
    "
  >
    {loading ? (
      <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
    ) : (
      <Globe className="w-4 h-4 text-blue-500" />
    )}
    Continue with Google
  </button>
);

// ── Divider ────────────────────────────────────────────────────
const Divider = () => (
  <div className="flex items-center gap-3">
    <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
      or
    </span>
    <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
  </div>
);

// ── Error Banner ───────────────────────────────────────────────
const ErrorBanner = ({ message }) =>
  message ? (
    <div
      className="
      px-4 py-3 rounded-xl
      bg-red-50 dark:bg-red-900/20
      border border-red-200 dark:border-red-800
      text-sm text-red-600 dark:text-red-400
      text-center
    "
    >
      {message}
    </div>
  ) : null;

// ── Success Banner ─────────────────────────────────────────────
const SuccessBanner = ({ message }) =>
  message ? (
    <div
      className="
      px-4 py-3 rounded-xl
      bg-green-50 dark:bg-green-900/20
      border border-green-200 dark:border-green-800
      text-sm text-green-600 dark:text-green-400
      text-center
    "
    >
      {message}
    </div>
  ) : null;

// ── LOGIN FORM ─────────────────────────────────────────────────
const LoginForm = ({ onSwitch, onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoad, setGoogleLoad] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email";
    if (!password) errs.password = "Password is required";
    return errs;
  };

  const handleLogin = async () => {
    setError("");
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});
    setLoading(true);
    try {
      await loginWithEmail(email, password);
      onSuccess();
    } catch (err) {
      setError(getFriendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setGoogleLoad(true);
    try {
      await loginWithGoogle();
      onSuccess();
    } catch (err) {
      setError(getFriendlyError(err.code));
    } finally {
      setGoogleLoad(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="flex flex-col gap-5">
      <ErrorBanner message={error} />

      {/* Google */}
      <GoogleButton onClick={handleGoogle} loading={googleLoad} />

      <Divider />

      {/* Email */}
      <InputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        icon={Mail}
        error={fieldErrors.email}
      />

      {/* Password */}
      <InputField
        label="Password"
        type={showPass ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        icon={Lock}
        error={fieldErrors.password}
        onKeyDown={handleKeyDown}
        rightElement={
          <button
            onClick={() => setShowPass((p) => !p)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            {showPass ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        }
      />

      {/* Submit */}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="
          w-full flex items-center justify-center gap-2
          px-4 py-3 rounded-xl
          bg-purple-600 hover:bg-purple-700
          text-white font-semibold text-sm
          shadow-lg shadow-purple-500/25
          transition-all duration-200
          hover:scale-[1.01] active:scale-[0.99]
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Sign In <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Switch to register */}
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        Don't have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
        >
          Create one
        </button>
      </p>
    </div>
  );
};

// ── REGISTER FORM ──────────────────────────────────────────────
const RegisterForm = ({ onSwitch, onSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoad, setGoogleLoad] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email";
    if (!password) errs.password = "Password is required";
    else if (password.length < 6) errs.password = "Minimum 6 characters";
    if (password !== confirm) errs.confirm = "Passwords do not match";
    return errs;
  };

  const handleRegister = async () => {
    setError("");
    setSuccess("");
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});
    setLoading(true);
    try {
      await registerWithEmail(email, password);
      setSuccess("Account created! Signing you in...");
      setTimeout(() => onSuccess(), 1000);
    } catch (err) {
      setError(getFriendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setGoogleLoad(true);
    try {
      await loginWithGoogle();
      onSuccess();
    } catch (err) {
      setError(getFriendlyError(err.code));
    } finally {
      setGoogleLoad(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <ErrorBanner message={error} />
      <SuccessBanner message={success} />

      {/* Google */}
      <GoogleButton onClick={handleGoogle} loading={googleLoad} />

      <Divider />

      {/* Name */}
      <InputField
        label="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ali Hassan"
        icon={User}
        error={fieldErrors.name}
      />

      {/* Email */}
      <InputField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        icon={Mail}
        error={fieldErrors.email}
      />

      {/* Password */}
      <InputField
        label="Password"
        type={showPass ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Min. 6 characters"
        icon={Lock}
        error={fieldErrors.password}
        rightElement={
          <button
            onClick={() => setShowPass((p) => !p)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            {showPass ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        }
      />

      {/* Confirm Password */}
      <InputField
        label="Confirm Password"
        type={showPass ? "text" : "password"}
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        placeholder="Repeat your password"
        icon={Lock}
        error={fieldErrors.confirm}
      />

      {/* Submit */}
      <button
        onClick={handleRegister}
        disabled={loading}
        className="
          w-full flex items-center justify-center gap-2
          px-4 py-3 rounded-xl
          bg-purple-600 hover:bg-purple-700
          text-white font-semibold text-sm
          shadow-lg shadow-purple-500/25
          transition-all duration-200
          hover:scale-[1.01] active:scale-[0.99]
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Create Account <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Switch to login */}
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        Already have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
};

// ── Friendly Firebase error messages ──────────────────────────
const getFriendlyError = (code) => {
  const map = {
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/email-already-in-use":
      "This email is already registered. Sign in instead.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/invalid-credential": "Invalid email or password.",
  };
  return map[code] || "Something went wrong. Please try again.";
};

// ── Main AuthPage ──────────────────────────────────────────────
const AuthPage = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "register"

  const handleSuccess = () => navigate("/");

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br from-purple-50 via-white to-purple-50
      dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
      flex items-center justify-center
      px-4 py-12
    "
    >
      <div className="w-full max-w-md">
        {/* ── Logo ────────────────────────────────────────── */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div
            className="
            w-14 h-14 rounded-2xl
            bg-gradient-to-br from-purple-500 to-purple-700
            flex items-center justify-center
            shadow-xl shadow-purple-500/30
          "
          >
            <MapPin className="w-7 h-7 text-white" />
          </div>
          <div className="text-center">
            <h1
              className="
              text-2xl font-bold
              bg-gradient-to-r from-purple-600 to-purple-400
              bg-clip-text text-transparent
            "
            >
              Travelore
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Your AI travel guide for Lahore
            </p>
          </div>
        </div>

        {/* ── Card ────────────────────────────────────────── */}
        <div
          className="
          bg-white dark:bg-gray-900
          rounded-2xl
          border border-gray-100 dark:border-gray-800
          shadow-xl shadow-black/5
          p-8
        "
        >
          {/* Tab switcher */}
          <div
            className="
            flex rounded-xl overflow-hidden
            bg-gray-100 dark:bg-gray-800
            p-1 mb-6
          "
          >
            {["login", "register"].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`
                  flex-1 py-2 rounded-lg text-sm font-semibold
                  transition-all duration-200 capitalize
                  ${
                    mode === m
                      ? "bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }
                `}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          {/* Form */}
          {mode === "login" ? (
            <LoginForm
              onSwitch={() => setMode("register")}
              onSuccess={handleSuccess}
            />
          ) : (
            <RegisterForm
              onSwitch={() => setMode("login")}
              onSuccess={handleSuccess}
            />
          )}
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-6">
          By continuing, you agree to Travelore's terms of service
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
