import { useState, useCallback } from "react";
import { getRecommendations, getPlaceById } from "../services/api";
import { sendChatMessage } from "../services/api";

// ── Main Hook ──────────────────────────────────────────────────
const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [aiTips,          setAiTips]          = useState("");
  const [nearbyPlaces,    setNearbyPlaces]    = useState([]);
  const [loading,         setLoading]         = useState(false);
  const [tipsLoading,     setTipsLoading]     = useState(false);
  const [error,           setError]           = useState(null);
  const [currentPlace,    setCurrentPlace]    = useState(null);

  // ── Haversine distance calculator ─────────────────────────
  // Calculates km between two lat/lng coordinates
  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R    = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a    =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  // ── Fetch AI tips for a place ──────────────────────────────
  const fetchAiTips = useCallback(async (place) => {
    setTipsLoading(true);
    setAiTips("");
    try {
      const prompt = `
        Give me a detailed travel guide for ${place.name} in Lahore, Pakistan.
        Include:
        - Best time to visit
        - What to see and do there
        - Food or shopping nearby
        - Budget tips
        - Any important visitor tips or warnings
        Keep it friendly, practical and under 200 words.
      `.trim();

      const data = await sendChatMessage(prompt, []);
      setAiTips(data.response || "");
    } catch (err) {
      setAiTips("Could not load AI tips at the moment.");
    } finally {
      setTipsLoading(false);
    }
  }, []);

  // ── Fetch similar places ───────────────────────────────────
  const fetchRecommendations = useCallback(async (place) => {
    setLoading(true);
    setError(null);
    try {
      // Build preference string from place data
      const preference = [
        place.name,
        place.category,
        place.description,
        ...(place.tags || []),
      ].filter(Boolean).join(" ");

      const data = await getRecommendations(preference, 4);

      // Filter out the current place from recommendations
      const filtered = data.filter(
        (p) => p.name?.toLowerCase() !== place.name?.toLowerCase()
      );

      setRecommendations(filtered);
    } catch (err) {
      setError("Could not load recommendations.");
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Find nearby places by coordinates ─────────────────────
  const findNearbyPlaces = useCallback((place, allPlaces) => {
    if (!place.coordinates?.lat || !place.coordinates?.lng) {
      setNearbyPlaces([]);
      return;
    }

    const withDistance = allPlaces
      .filter((p) => p.name !== place.name && p.coordinates?.lat)
      .map((p) => ({
        ...p,
        distance: getDistance(
          place.coordinates.lat,
          place.coordinates.lng,
          p.coordinates.lat,
          p.coordinates.lng
        ),
      }))
      .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
      .slice(0, 3); // top 3 nearest

    setNearbyPlaces(withDistance);
  }, []);

  // ── Main trigger — call this when user clicks a place ─────
  const loadPlaceRecommendations = useCallback(async (place, allPlaces = []) => {
    setCurrentPlace(place);

    // Run all three in parallel
    await Promise.all([
      fetchAiTips(place),
      fetchRecommendations(place),
      Promise.resolve(findNearbyPlaces(place, allPlaces)),
    ]);
  }, [fetchAiTips, fetchRecommendations, findNearbyPlaces]);

  // ── Reset all state ────────────────────────────────────────
  const reset = useCallback(() => {
    setRecommendations([]);
    setAiTips("");
    setNearbyPlaces([]);
    setLoading(false);
    setTipsLoading(false);
    setError(null);
    setCurrentPlace(null);
  }, []);

  return {
    recommendations,
    aiTips,
    nearbyPlaces,
    loading,
    tipsLoading,
    error,
    currentPlace,
    loadPlaceRecommendations,
    reset,
  };
};

export default useRecommendations;