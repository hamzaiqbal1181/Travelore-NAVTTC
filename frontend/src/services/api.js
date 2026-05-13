import axios from "axios";

// ── Base Axios Instance ────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds (AI responses can take time)
});

// ── Request Interceptor (logs every request in dev) ───────────
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log(
        `📤 API Request: ${config.method?.toUpperCase()} ${config.url}`,
      );
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response Interceptor (global error handling) ──────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.DEV) {
      console.error("❌ API Error:", error.response?.data || error.message);
    }

    // Friendly error messages
    if (!error.response) {
      return Promise.reject({
        message: "Cannot connect to server. Make sure the backend is running.",
      });
    }

    if (error.response.status === 500) {
      return Promise.reject({
        message: "Server error. Please try again in a moment.",
      });
    }

    return Promise.reject(error.response?.data || error);
  },
);

// ─────────────────────────────────────────────────────────────
// 💬 CHAT ENDPOINTS
// ─────────────────────────────────────────────────────────────

/**
 * Send a message to the AI chatbot
 * @param {string} message - User's message
 * @param {Array}  history - Previous messages [{role, content}]
 * @returns {Promise<{response: string}>}
 */
export const sendChatMessage = async (message, history = []) => {
  const res = await api.post("/chat", { message, history });
  return res.data;
};

/**
 * Clear chat session on the backend
 * @param {string} sessionId
 */
export const clearChatSession = async (sessionId) => {
  const res = await api.post("/chat/clear", { session_id: sessionId });
  return res.data;
};

// ─────────────────────────────────────────────────────────────
// 🕌 PLACES ENDPOINTS
// ─────────────────────────────────────────────────────────────

/**
 * Get all Lahore places (optionally filtered by category)
 * @param {string} category - 'all' | 'historical' | 'food' | 'hotels' | 'parks' | 'shopping'
 * @returns {Promise<Array>}
 */
export const getPlaces = async (category = "all") => {
  const params = category !== "all" ? { category } : {};
  const res = await api.get("/places", { params });
  return res.data;
};

/**
 * Get a single place by its ID
 * @param {string} placeId
 * @returns {Promise<Object>}
 */
export const getPlaceById = async (placeId) => {
  const res = await api.get(`/places/${placeId}`);
  return res.data;
};

/**
 * Search places by keyword
 * @param {string} query
 * @returns {Promise<Array>}
 */
export const searchPlaces = async (query) => {
  const res = await api.get("/places/search", { params: { q: query } });
  return res.data;
};

// ─────────────────────────────────────────────────────────────
// 🌤️ WEATHER ENDPOINT
// ─────────────────────────────────────────────────────────────

/**
 * Get current weather for Lahore
 * @returns {Promise<{temp, description, humidity, icon}>}
 */
export const getWeather = async () => {
  const res = await api.get("/weather");
  return res.data;
};

// ─────────────────────────────────────────────────────────────
// ⭐ RECOMMENDATIONS ENDPOINT
// ─────────────────────────────────────────────────────────────

/**
 * Get AI-powered place recommendations
 * @param {string} preference - User's preference text e.g. "historical mughal architecture"
 * @param {number} topN       - How many results to return
 * @returns {Promise<Array>}
 */
export const getRecommendations = async (preference, topN = 3) => {
  const res = await api.post("/recommend", { preference, top_n: topN });
  return res.data;
};
// ─────────────────────────────────────────────────────────────
// 🌤️ WEATHER ENDPOINTS
// ─────────────────────────────────────────────────────────────

/**
 * Get full weather analysis for Lahore
 */
export const getWeatherAnalysis = async () => {
  const res = await api.get("/weather/current");
  return res.data;
};

/**
 * Get weather-aware place recommendations
 * @param {string} category
 * @param {number} topN
 */

// export const getWeatherRecommendations = async (category = "all", topN = 5) => {
//   const res = await api.post("/weather/recommendations", {
//     category,
//     top_n: topN,
//   });
//   return res.data;
// };

/**
 * Force refresh weather cache
 */
export const refreshWeather = async () => {
  const res = await api.post("/weather/refresh");
  return res.data;
};

export default api;

// // This is a placeholder for your API logic
// const API_KEY = "YOUR_OPENWEATHER_API_KEY"; // You can get this later
// const BASE_URL = "https://api.openweathermap.org/data/2.5";

// export const getWeather = async (city) => {
//   try {
//     // For now, we return dummy data so your app doesn't crash
//     // Once you have an API key, you can uncomment the fetch code below
//     return {
//       temp: 25,
//       condition: "Sunny",
//       city: city,
//     };

//     /*
//     const response = await fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
//     if (!response.ok) throw new Error("Weather data not found");
//     return await response.json();
//     */
//   } catch (error) {
//     console.error("Error fetching weather:", error);
//     return null;
//   }
// };
