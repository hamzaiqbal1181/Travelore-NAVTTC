import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import statsBgImage from "../assets/fort.jpg";
import wallImg from "../assets/hammam.jpg";
import WeatherBanner from "../components/weather/WeatherBanner";
import {
  MessageCircle,
  Compass,
  Map,
  ArrowRight,
  Landmark,
  UtensilsCrossed,
  Hotel,
  CloudSun,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { getWeather } from "../services/api";

// ── Static Data ────────────────────────────────────────────────
const features = [
  {
    icon: MessageCircle,
    color: "purple",
    title: "AI Chat Assistant",
    desc: "Ask anything about Lahore in plain English or Urdu. Get instant, intelligent answers.",
    path: "/chat",
  },
  {
    icon: Compass,
    color: "amber",
    title: "Explore Places",
    desc: "Browse historical sites, restaurants, hotels, parks, and shopping spots.",
    path: "/explore",
  },
  {
    icon: Map,
    color: "blue",
    title: "Interactive Map",
    desc: "See all Lahore attractions on a live map. Click any marker for full details.",
    path: "/map",
  },
];

const highlights = [
  { icon: Landmark, label: "Historical Sites", count: "20+" },
  { icon: UtensilsCrossed, label: "Restaurants", count: "15+" },
  { icon: Hotel, label: "Hotels", count: "10+" },
  { icon: Star, label: "Avg Rating", count: "4.7" },
];

const stats = [
  { icon: TrendingUp, value: "20+", label: "Places Listed" },
  { icon: Users, value: "100%", label: "Free to Use" },
  { icon: Zap, value: "RAG", label: "AI Technology" },
  { icon: Star, value: "4.7", label: "Average Rating" },
];

const colorMap = {
  purple: {
    icon: "bg-orange-50 dark:bg-orange-500/30 text-orange-600 dark:text-orange-400",
    btn: "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20",
  },
  amber: {
    icon: "bg-orange-50 dark:bg-orange-500/30 text-orange-600 dark:text-orange-400",
    btn: "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20",
  },
  blue: {
    icon: "bg-orange-50 dark:bg-orange-500/30 text-orange-600 dark:text-orange-400",
    btn: "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/20",
  },
};

// ── Weather Widget ─────────────────────────────────────────────
const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWeather()
      .then(setWeather)
      .catch(() => setWeather(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div
        className="
        flex items-center gap-3 px-4 py-3 rounded-2xl
        bg-white/10 backdrop-blur-sm border border-white/20
        animate-pulse
      "
      >
        <div className="w-8 h-8 rounded-full bg-white/20" />
        <div className="flex flex-col gap-1">
          <div className="w-24 h-3 rounded bg-white/20" />
          <div className="w-16 h-3 rounded bg-white/20" />
        </div>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div
      className="
      flex items-center gap-3 px-4 py-3 rounded-2xl
      bg-white/10 backdrop-blur-sm border border-white/20
      text-white
    "
    >
      <CloudSun className="w-8 h-8 shrink-0" />
      <div>
        <p className="text-sm font-semibold">
          {weather.temp}°C — {weather.description}
        </p>
        <p className="text-xs opacity-70">Lahore, Pakistan</p>
      </div>
    </div>
  );
};

// ── Hero Section ───────────────────────────────────────────────
// const Hero = ({ onExplore, onChat }) => (
//   <section
//     className="
//     relative overflow-hidden
//     bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800
//     dark:from-purple-900 dark:via-purple-800 dark:to-gray-900
//   "
//   >
//     {/* Background decoration */}
//     <div className="absolute inset-0 overflow-hidden pointer-events-none">
//       <div
//         className="
//         absolute -top-32 -right-32 w-96 h-96 rounded-full
//         bg-purple-500/20 blur-3xl
//       "
//       />
//       <div
//         className="
//         absolute -bottom-20 -left-20 w-72 h-72 rounded-full
//         bg-purple-400/20 blur-3xl
//       "
//       />
//       {/* Subtle grid pattern */}
//       <div
//         className="
//         absolute inset-0 opacity-5
//         [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)]
//         [background-size:40px_40px]
//       "
//       />
//     </div>

//     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
//       <div className="flex flex-col items-center text-center gap-8">
//         {/* Badge */}
//         <div
//           className="
//           inline-flex items-center gap-2 px-4 py-2 rounded-full
//           bg-white/10 backdrop-blur-sm border border-white/20
//           text-white text-sm font-medium
//         "
//         >
//           <Zap className="w-3.5 h-3.5 text-amber-300" />
//           AI-Powered Travel Assistant for Lahore
//         </div>

//         {/* Heading */}
//         <div className="flex flex-col gap-4">
//           <h1
//             className="
//             text-4xl sm:text-5xl md:text-6xl font-bold
//             text-white leading-tight tracking-tight
//           "
//           >
//             Explore Lahore
//             <span
//               className="
//               block
//               bg-gradient-to-r from-amber-300 to-orange-300
//               bg-clip-text text-transparent
//             "
//             >
//               Like Never Before
//             </span>
//           </h1>
//           <p
//             className="
//             text-lg text-purple-100 max-w-2xl leading-relaxed
//           "
//           >
//             Your intelligent travel companion for the City of Gardens. Ask
//             questions, discover hidden gems, and plan the perfect Lahore
//             experience — powered by AI.
//           </p>
//         </div>

//         {/* Weather widget */}
//         <WeatherWidget />

//         {/* CTA Buttons */}
//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//           <button
//             onClick={onChat}
//             className="
//               w-full sm:w-auto
//               flex items-center justify-center gap-2
//               px-8 py-3.5 rounded-xl
//               bg-white text-purple-700
//               font-semibold text-sm
//               shadow-xl shadow-black/20
//               hover:shadow-2xl hover:scale-105
//               transition-all duration-200
//             "
//           >
//             <MessageCircle className="w-4 h-4" />
//             Ask AI Assistant
//             <ArrowRight className="w-4 h-4" />
//           </button>
//           <button
//             onClick={onExplore}
//             className="
//               w-full sm:w-auto
//               flex items-center justify-center gap-2
//               px-8 py-3.5 rounded-xl
//               bg-white/10 backdrop-blur-sm border border-white/30
//               text-white font-semibold text-sm
//               hover:bg-white/20
//               transition-all duration-200
//             "
//           >
//             <Compass className="w-4 h-4" />
//             Explore Places
//           </button>
//         </div>

//         {/* Highlight pills */}
//         <div
//           className="
//           flex flex-wrap justify-center gap-3 pt-2
//         "
//         >
//           {highlights.map(({ icon: Icon, label, count }) => (
//             <div
//               key={label}
//               className="
//                 flex items-center gap-2 px-4 py-2 rounded-full
//                 bg-white/10 border border-white/20
//                 text-white text-sm
//               "
//             >
//               <Icon className="w-4 h-4 text-amber-300" />
//               <span className="font-bold">{count}</span>
//               <span className="opacity-80">{label}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   </section>
// );
// ── Hero Section with Video Background ──────────────────────────
const Hero = ({ onExplore, onChat }) => {
  // Replace this with your actual Cloudinary URL
  const VIDEO_URL =
    "https://res.cloudinary.com/de12mwphp/video/upload/v12345678/Lahore_vitw83.mp4";

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gray-900">
      {/* 1. The Video Element */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_URL} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 2. Dark Overlay (Important for text readability) */}
      {/* <div className="absolute inset-0 bg-black/50 dark:bg-black/70 z-10" /> */}

      {/* 3. Subtle Gradient Overlay (Matches your theme) */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-transparent to-gray-900 z-10" /> */}

      {/* 4. Content Container (Increased Z-index to stay on top) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-orange-500 text-sm font-medium shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200">
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            AI-Powered Travel Assistant for Lahore
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              Explore Lahore
              <span className="block bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                Like Never Before
              </span>
            </h1>
            <p className="text-lg text-gray-100 max-w-2xl leading-relaxed drop-shadow-md">
              Your intelligent travel companion for the City of Gardens. Ask
              questions, discover hidden gems, and plan the perfect Lahore
              experience — powered by AI.
            </p>
          </div>

          {/* Weather widget */}
          {/* <WeatherWidget /> */}
          <WeatherBanner compact={true} />

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onChat}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-orange-300 font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Ask AI Assistant
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExplore}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white  text-orange-300 font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              <Compass className="w-4 h-4" />
              Explore Places
            </button>
          </div>

          {/* Highlight pills */}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {highlights.map(({ icon: Icon, label, count }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white text-sm"
              >
                <Icon className="w-4 h-4 text-amber-300" />
                <span className="font-bold">{count}</span>
                <span className="opacity-80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Stats Bar ──────────────────────────────────────────────────

const StatsBar = () => (
  <section
    className="
    bg-white dark:bg-gray-100
    border-b border-gray-100 dark:border-gray-800
  "
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 text-center"
          >
            <div
              className="
              w-10 h-10 rounded-xl
              bg-orange-400 dark:bg-orange-400
              flex items-center justify-center
            "
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-orange-800 dark:text-orange-400">
              {value}
            </p>
            <p className="text-xs text-orange-500 dark:text-orange-400 font-medium">
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Features Section ───────────────────────────────────────────
const FeaturesSection = ({ onNavigate }) => (
  <section
    className="
    relative overflow-hidden
    py-16 md:py-24
  "
  >
    {/* 2. BACKGROUND IMAGE LAYER */}
    <div 
      className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${statsBgImage})` }} 
    />

    {/* 3. THE OVERLAY (Matches your orange-50 theme with 95% opacity) */}
    <div className="absolute inset-0 z-10 5" />

    {/* 4. THE CONTENT (Wrapped in a relative div with z-20) */}
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-sm font-semibold text-white uppercase tracking-widest mb-2">
          Everything You Need
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
          Your Complete Lahore Guide
        </h2>
        <p className="mt-3 text-white max-w-xl mx-auto">
          Three powerful tools to help you explore, discover, and experience the
          best of Lahore.
        </p>
      </div>

      {/* Cards (Logic remains exactly the same) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map(({ icon: Icon, color, title, desc, path }) => (
          <div
            key={title}
            className="
              flex flex-col gap-5 p-6 rounded-2xl
              bg-white
              shadow-sm hover:shadow-lg hover:shadow-black/5
              dark:hover:shadow-black/20
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            {/* Icon */}
            <div
              className={`
              w-12 h-12 rounded-xl
              flex items-center justify-center
              ${colorMap[color].icon}
            `}
            >
              <Icon className="w-6 h-6" />
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <h3 className="font-bold text-orange-600 dark:text-orange-400">
                {title}
              </h3>
              <p className="text-sm text-orange-600 dark:text-orange-400 leading-relaxed">
                {desc}
              </p>
            </div>

            <button
              onClick={() => onNavigate(path)}
              className={`
                flex items-center justify-center gap-2
                px-4 py-2.5 rounded-xl text-sm font-medium
                shadow-md transition-all duration-200
                hover:scale-[1.02] active:scale-[0.98]
                ${colorMap[color].btn}
              `}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);
// const FeaturesSection = ({ onNavigate }) => (
//   <section
//     className="
//     // bg-orange-50 dark:bg-orange-300
//     py-16 md:py-24
//   "
//   >
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2">
//           Everything You Need
//         </p>
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
//           Your Complete Lahore Guide
//         </h2>
//         <p className="mt-3 text-orange-600 dark:text-orange-400 max-w-xl mx-auto">
//           Three powerful tools to help you explore, discover, and experience the
//           best of Lahore.
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {features.map(({ icon: Icon, color, title, desc, path }) => (
//           <div
//             key={title}
//             className="
//               flex flex-col gap-5 p-6 rounded-2xl
//               bg-white
//               shadow-sm hover:shadow-lg hover:shadow-black/5
//               dark:hover:shadow-black/20
//               hover:-translate-y-1
//               transition-all duration-300
//             "
//           >
//             {/* Icon */}
//             <div
//               className={`
//               w-12 h-12 rounded-xl
//               flex items-center justify-center
//               ${colorMap[color].icon}
//             `}
//             >
//               <Icon className="w-6 h-6" />
//             </div>

//             <div className="flex flex-col gap-2 flex-1">
//               <h3 className="font-bold text-orange-600 dark:text-orange-400">
//                 {title}
//               </h3>
//               <p className="text-sm text-orange-600 dark:text-orange-400 leading-relaxed">
//                 {desc}
//               </p>
//             </div>

//             <button
//               onClick={() => onNavigate(path)}
//               className={`
//                 flex items-center justify-center gap-2
//                 px-4 py-2.5 rounded-xl text-sm font-medium
//                 shadow-md transition-all duration-200
//                 hover:scale-[1.02] active:scale-[0.98]
//                 ${colorMap[color].btn}
//               `}
//             >
//               Get Started
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// ── Popular Places Preview ─────────────────────────────────────
const PopularPlaces = ({ onExplore }) => {
  const places = [
    { name: "Badshahi Mosque", emoji: "🕌", rating: 4.9, fee: "Free" },
    { name: "Lahore Fort", emoji: "🏰", rating: 4.8, fee: "Rs. 500" },
    { name: "Food Street", emoji: "🍛", rating: 4.8, fee: "Free" },
    { name: "Shalimar Gardens", emoji: "🌿", rating: 4.6, fee: "Rs. 30" },
    { name: "Minar-e-Pakistan", emoji: "🗼", rating: 4.7, fee: "Free" },
    { name: "Wagah Border", emoji: "🇵🇰", rating: 4.9, fee: "Free" },
  ];

  return (
    <section
      className="
      bg-white 
      py-16 md:py-24
    "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2">
              Top Picks
            </p>
            <h2 className="text-3xl font-bold text-orange-600 dark:text-orange-500">
              Must-Visit Places
            </h2>
          </div>
          <button
            onClick={onExplore}
            className="
              hidden sm:flex items-center gap-1.5
              text-sm font-medium text-orange-600 dark:text-orange-400
              hover:underline
            "
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {places.map(({ name, emoji, rating, fee }) => (
            <div
              key={name}
              onClick={onExplore}
              className="
                flex items-center gap-4 p-4 rounded-xl
                border border-orange-100 dark:border-orange-800
                hover:border-orange-200 dark:hover:border-orange-800
                hover:bg-orange-50/50 dark:hover:bg-orange-900/10
                cursor-pointer
                transition-all duration-200 group
              "
            >
              <div
                className="
                w-12 h-12 rounded-xl shrink-0
                bg-orange-50 dark:bg-orange-500
                flex items-center justify-center text-2xl
              "
              >
                {emoji}
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <p
                  className="
                  font-semibold text-sm text-orange-800 dark:text-orange-300
                  group-hover:text-orange-600 dark:group-hover:text-orange-400
                  transition-colors truncate
                "
                >
                  {name}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-amber-500 font-medium">
                    ⭐ {rating}
                  </span>
                  <span className="text-xs text-orange-400">·</span>
                  <span
                    className={`text-xs font-medium ${
                      fee === "Free"
                        ? "text-green-500"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    🎟️ {fee}
                  </span>
                </div>
              </div>
              <ArrowRight
                className="
                w-4 h-4 text-orange-300 dark:text-orange-600
                group-hover:text-orange-400
                group-hover:translate-x-1
                transition-all duration-200
              "
              />
            </div>
          ))}
        </div>

        {/* Mobile view all button */}
        <button
          onClick={onExplore}
          className="
            sm:hidden mt-6 w-full
            flex items-center justify-center gap-2
            px-4 py-3 rounded-xl
            border border-gray-200 dark:border-gray-700
            text-sm font-medium text-gray-600 dark:text-gray-400
            hover:bg-gray-50 dark:hover:bg-gray-800
            transition-colors duration-200
          "
        >
          View All Places
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

// ── CTA Banner ─────────────────────────────────────────────────


const CTABanner = ({ onChat }) => (
  <section
    className="
    relative overflow-hidden
    py-20 md:py-24
  "
  >
    {/* 2. BACKGROUND IMAGE LAYER */}
    <div 
      className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${wallImg})` }} 
    />

    {/* 3. THE OVERLAY (Using a vibrant orange gradient to make the white text pop) */}
    <div className="absolute inset-0 z-10 " />

    {/* 4. THE CONTENT (Logic and items remain exactly the same) */}
    <div
      className="
      relative z-20
      max-w-3xl mx-auto px-4 sm:px-6 lg:px-8
      text-center flex flex-col items-center gap-6
    "
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-md">
        Ready to Explore Lahore?
      </h2>
      
      {/* Changed text-orange-500 to text-orange-50 for better readability on the dark background */}
      <p className="text-orange-50 font-medium leading-relaxed">
        Chat with our AI assistant and get personalized recommendations,
        real-time information, and answers to all your Lahore travel questions.
      </p>

      <button
        onClick={onChat}
        className="
          flex items-center gap-2
          px-8 py-3.5 rounded-xl
          bg-white text-orange-600
          font-bold text-sm
          shadow-xl hover:shadow-orange-900/20
          hover:scale-105 transition-all duration-200
        "
      >
        <MessageCircle className="w-4 h-4" />
        Start Chatting Now
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </section>
);
// const CTABanner = ({ onChat }) => (
//   <section
//     className="
//     bg-orange-50 dark:bg-orange-300
//     py-16
//   "
//   >
//     <div
//       className="
//       max-w-3xl mx-auto px-4 sm:px-6 lg:px-8
//       text-center flex flex-col items-center gap-6
//     "
//     >
//       <h2 className="text-3xl font-bold text-white">
//         Ready to Explore Lahore?
//       </h2>
//       <p className="text-orange-500 leading-relaxed">
//         Chat with our AI assistant and get personalized recommendations,
//         real-time information, and answers to all your Lahore travel questions.
//       </p>
//       <button
//         onClick={onChat}
//         className="
//           flex items-center gap-2
//           px-8 py-3.5 rounded-xl
//           bg-white text-orange-500
//           font-semibold text-sm
//           shadow-xl hover:shadow-2xl
//           hover:scale-105 transition-all duration-200
//         "
//       >
//         <MessageCircle className="w-4 h-4" />
//         Start Chatting Now
//         <ArrowRight className="w-4 h-4" />
//       </button>
//     </div>
//   </section>
// );

// ── Footer ─────────────────────────────────────────────────────
const Footer = () => (
  <footer
    className="
    bg-gray-100 
    py-8 text-center
  "
  >
    <p className="text-sm text-gray-500">
      © 2025 Travelore · Built with ❤️ for Lahore · NAVTTC Project
    </p>
  </footer>
);

// ── Main HomePage ──────────────────────────────────────────────
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      <Hero
        onChat={() => navigate("/chat")}
        onExplore={() => navigate("/explore")}
      />
      <StatsBar />
      <FeaturesSection onNavigate={navigate} />
      <PopularPlaces onExplore={() => navigate("/explore")} />
      <CTABanner onChat={() => navigate("/chat")} />
      <Footer />
    </div>
  );
};

export default HomePage;
