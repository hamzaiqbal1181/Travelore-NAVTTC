import { useEffect, useRef, useState } from "react";
import { MapPin, Layers, Locate, X } from "lucide-react";
import { CategoryBadge, RatingBadge, FeeBadge } from "../ui/Badge";
import { InlineLoader } from "../ui/Loader";
import { getPlaces } from "../../services/api";
import { useNavigate } from "react-router-dom";

// ── Category color map (for markers) ──────────────────────────
const markerColors = {
  historical: "#9333ea", // purple
  food: "#f59e0b", // amber
  hotels: "#3b82f6", // blue
  parks: "#22c55e", // green
  shopping: "#f97316", // orange
  all: "#6b7280", // gray
};

// ── Create custom SVG marker ───────────────────────────────────
const createMarkerIcon = (category) => {
  const color = markerColors[category] || markerColors.all;

  // We build an SVG pin and encode it for use as an icon URL
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
      <path
        d="M16 0C7.163 0 0 7.163 0 16c0 10 16 24 16 24S32 26 32 16C32 7.163 24.837 0 16 0z"
        fill="${color}"
        opacity="0.95"
      />
      <circle cx="16" cy="16" r="7" fill="white" opacity="0.9"/>
      <circle cx="16" cy="16" r="4" fill="${color}"/>
    </svg>
  `;

  const encoded = `data:image/svg+xml;base64,${btoa(svg)}`;
  return encoded;
};

// ── Place Detail Panel (shown when marker is clicked) ─────────
const PlaceDetailPanel = ({ place, onClose, onChat }) => (
  <div
    className="
    absolute bottom-4 left-4 right-4
    md:left-auto md:right-4 md:w-80
    z-[1000]
    rounded-2xl overflow-hidden
    bg-white dark:bg-gray-900
    border border-gray-100 dark:border-gray-800
    shadow-2xl shadow-black/20
    animate-in
  "
  >
    {/* Image */}
    {place.image_url && (
      <div className="relative h-36 overflow-hidden">
        <img
          src={place.image_url}
          alt={place.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-2 left-3">
          <CategoryBadge category={place.category} size="sm" />
        </div>
      </div>
    )}

    <div className="p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm leading-snug">
          {place.name}
        </h3>
        <button
          onClick={onClose}
          className="
            w-7 h-7 rounded-lg shrink-0
            flex items-center justify-center
            text-gray-400 hover:text-gray-700 dark:hover:text-gray-200
            hover:bg-gray-100 dark:hover:bg-gray-800
            transition-colors duration-200
          "
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
        <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
        {place.location}
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5">
        {place.rating && <RatingBadge rating={place.rating} size="sm" />}
        {place.entry_fee && <FeeBadge fee={place.entry_fee} size="sm" />}
      </div>

      {/* Description */}
      {place.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
          {place.description}
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={() => {
            const q = place.coordinates
              ? `${place.coordinates.lat},${place.coordinates.lng}`
              : encodeURIComponent(`${place.name} Lahore`);
            window.open(`https://maps.google.com/?q=${q}`, "_blank");
          }}
          className="
            flex-1 py-2 rounded-lg text-xs font-medium
            border border-gray-200 dark:border-gray-700
            text-gray-600 dark:text-gray-400
            hover:bg-gray-50 dark:hover:bg-gray-800
            transition-colors duration-200
          "
        >
          Google Maps
        </button>
        <button
          onClick={() => onChat(place.name)}
          className="
            flex-1 py-2 rounded-lg text-xs font-medium
            bg-purple-600 hover:bg-purple-700
            text-white shadow-md shadow-purple-500/20
            transition-all duration-200
          "
        >
          Ask AI
        </button>
      </div>
    </div>
  </div>
);

// ── Map Legend ─────────────────────────────────────────────────
const MapLegend = () => (
  <div
    className="
    absolute top-4 left-4 z-[1000]
    rounded-xl overflow-hidden
    bg-white/95 dark:bg-gray-900/95
    backdrop-blur-sm
    border border-gray-100 dark:border-gray-800
    shadow-lg p-3
  "
  >
    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
      Legend
    </p>
    <div className="flex flex-col gap-1.5">
      {Object.entries(markerColors)
        .filter(([key]) => key !== "all")
        .map(([category, color]) => (
          <div key={category} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs text-gray-600 dark:text-gray-400 capitalize">
              {category}
            </span>
          </div>
        ))}
    </div>
  </div>
);

// ── Main MapView Component ─────────────────────────────────────
const MapView = () => {
  const mapRef = useRef(null); // DOM container
  const leafletRef = useRef(null); // Leaflet map instance
  const markersRef = useRef([]); // All marker references

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showLegend, setShowLegend] = useState(true);

  const navigate = useNavigate();

  // ── Fetch places ───────────────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPlaces("all");
        setPlaces(data);
      } catch (err) {
        console.error("Failed to load places for map:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ── Init Leaflet map ───────────────────────────────────────
  useEffect(() => {
    if (loading || !mapRef.current || leafletRef.current) return;

    // Dynamically import Leaflet (avoids SSR issues)
    import("leaflet").then((L) => {
      // Lahore center coordinates
      const map = L.map(mapRef.current, {
        center: [31.5204, 74.3587],
        zoom: 13,
        zoomControl: false,
      });

      // Tile layer — OpenStreetMap
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Custom zoom controls position
      L.control.zoom({ position: "bottomright" }).addTo(map);

      leafletRef.current = map;

      // ── Add markers ─────────────────────────────────────
      places.forEach((place) => {
        if (!place.coordinates?.lat || !place.coordinates?.lng) return;

        const iconUrl = createMarkerIcon(place.category || "all");

        const icon = L.icon({
          iconUrl,
          iconSize: [32, 40],
          iconAnchor: [16, 40],
          popupAnchor: [0, -40],
        });

        const marker = L.marker(
          [place.coordinates.lat, place.coordinates.lng],
          { icon },
        ).addTo(map);

        // Click marker → show detail panel
        marker.on("click", () => {
          setSelectedPlace(place);
          map.panTo([place.coordinates.lat, place.coordinates.lng]);
        });

        // Tooltip on hover
        marker.bindTooltip(place.name, {
          direction: "top",
          offset: [0, -38],
          className: "leaflet-custom-tooltip",
        });

        markersRef.current.push(marker);
      });
    });

    // Cleanup on unmount
    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
      }
    };
  }, [loading, places]);

  // ── Navigate to chat ───────────────────────────────────────
  const handleChat = (placeName) => {
    navigate("/chat", {
      state: { prompt: `Tell me everything about ${placeName}` },
    });
  };

  // ── Recenter map on Lahore ─────────────────────────────────
  const handleRecenter = () => {
    leafletRef.current?.flyTo([31.5204, 74.3587], 13, {
      animate: true,
      duration: 1,
    });
  };

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
      {/* ── Loading overlay ──────────────────────────────── */}
      {loading && (
        <div
          className="
          absolute inset-0 z-[1000]
          flex items-center justify-center
          bg-gray-50 dark:bg-gray-950
        "
        >
          <InlineLoader message="Loading map..." />
        </div>
      )}

      {/* ── Map container ────────────────────────────────── */}
      <div ref={mapRef} className="w-full h-full" />

      {/* ── Legend ───────────────────────────────────────── */}
      {showLegend && !loading && <MapLegend />}

      {/* ── Top-right controls ───────────────────────────── */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        {/* Toggle legend */}
        <button
          onClick={() => setShowLegend((prev) => !prev)}
          className="
            w-9 h-9 rounded-xl
            bg-white/95 dark:bg-gray-900/95
            backdrop-blur-sm
            border border-gray-100 dark:border-gray-800
            flex items-center justify-center
            text-gray-500 dark:text-gray-400
            hover:text-purple-600 dark:hover:text-purple-400
            shadow-md transition-colors duration-200
          "
          title="Toggle legend"
        >
          <Layers className="w-4 h-4" />
        </button>

        {/* Recenter */}
        <button
          onClick={handleRecenter}
          className="
            w-9 h-9 rounded-xl
            bg-white/95 dark:bg-gray-900/95
            backdrop-blur-sm
            border border-gray-100 dark:border-gray-800
            flex items-center justify-center
            text-gray-500 dark:text-gray-400
            hover:text-purple-600 dark:hover:text-purple-400
            shadow-md transition-colors duration-200
          "
          title="Recenter map"
        >
          <Locate className="w-4 h-4" />
        </button>
      </div>

      {/* ── Place detail panel ────────────────────────────── */}
      {selectedPlace && (
        <PlaceDetailPanel
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          onChat={handleChat}
        />
      )}

      {/* ── Leaflet tooltip custom style ─────────────────── */}
      <style>{`
        .leaflet-custom-tooltip {
          background: white;
          border: none;
          border-radius: 8px;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 600;
          color: #374151;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .leaflet-custom-tooltip::before {
          display: none;
        }
        .dark .leaflet-custom-tooltip {
          background: #1f2937;
          color: #e5e7eb;
        }
        .leaflet-container {
          font-family: inherit;
        }
      `}</style>
    </div>
  );
};

export default MapView;
