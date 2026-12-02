<<<<<<< HEAD
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import {MapContainer, TileLayer, GeoJSON, useMap} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapStyles.css';

// Moves the map: zooms to all stations when the operator changes, flies to a searched station
function MapFocus({ operator, stations, focusStation }) {
  const map = useMap();
  const firstOperator = useRef(operator);

  useEffect(() => {
    // Keep the starting view (Tokyo Station) until the operator is changed
    if (operator === firstOperator.current || !stations?.features?.length) return;
    map.fitBounds(L.geoJSON(stations).getBounds());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, operator, stations?.features?.[0]?.properties.operator]);

  useEffect(() => {
    if (!focusStation) return;
    const [lng, lat] = focusStation.geometry.coordinates;
    map.flyTo([lat, lng], 16);
  }, [map, focusStation]);

  return null;
}

export default function StationMap({geojsonData, stations, onStationSelect, operator, focusStation}) {
=======
import React, {useState} from 'react';
import {MapContainer, TileLayer, GeoJSON} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapStyles.css';

export default function StationMap({geojsonData}) {

    // Check whether Zen Mode is enabled or not
    const [isZenMode, setIsZenMode] = useState(false);
>>>>>>> e2ab595 (Add Zen route toggle and dark mode styling to StationMap)
    // Centering around Tokyo Station for now
    const tokyoStationCoords = [35.6812, 139.7671];

    // Function to style the GeoJSON features ie: what lines look like on the map, what steps look like or step-free paths
    const stylePath = (feature) => {
        // HokoNavi represents step-free paths with specific properties ie: rt_type for route type
        const isStepFree = feature.properties.has_stairs === 0;

        if (isZenMode) {
      return {
        color: isStepFree ? '#00ffff' : '#333333', // Neon cyan for safe, dark gray for stairs
        weight: isStepFree ? 6 : 2,
        opacity: isStepFree ? 1 : 0.2,
        className: isStepFree ? 'glowing-path' : ''
      };
    } else {
      // Standard daylight colors
      return {
      color: isStepFree ? '#3b82f6' : '#ef4444', // Blue for good, Red for stairs
      weight: 5,
      opacity: 0.7,
    };
   }
  };

  // Stations from the backend: one small clickable circle per station.
  // Bigger circle = more passengers per day (5px with no data, about 20-24px for the busiest).
  const stationRadius = (passengers) => (passengers ? 5 + Math.sqrt(passengers) / 55 : 5);
  const stationPoint = (feature, latlng) =>
    L.circleMarker(latlng, { radius: stationRadius(feature.properties.passengers_per_day), weight: 1 });

  const onEachStation = (feature, layer) => {
    layer.bindTooltip(feature.properties.name_en);
    layer.on('click', () => onStationSelect?.(feature.properties));
  };

  return (
    <div className="map-wrapper" style={{ position: 'relative' }}>
      
      {/* The massive UI toggle button */}
      <button 
        onClick={() => setIsZenMode(!isZenMode)}
        className={`zen-toggle-btn ${isZenMode ? 'active' : ''}`}
      >
        {isZenMode ? '🌐 Exit Zen Mode' : '🧘 Activate Zen Route'}
      </button>

      <MapContainer 
        center={tokyoStationCoords} 
        zoom={16} 
        style={{ height: '600px', width: '100%' }}
      >
        {/* Toggle between standard maps and a muted dark mode map for better visibility */}
        <TileLayer
          attribution='&copy; OpenStreetMap & Carto'
          url={
            isZenMode 
              ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" 
              : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          }
        />

        {geojsonData && (
          <GeoJSON 
            // The key forces Leaflet to redraw the paths when the state changes
            key={isZenMode ? 'zen' : 'standard'} 
            data={geojsonData} 
            style={stylePath}
          />
        )}

        {/* Stations (the key redraws the layer when the data changes) */}
        {stations && (
          <GeoJSON
            key={stations.features.map((f) => f.properties.name).join()}
            data={stations}
            pointToLayer={stationPoint}
            onEachFeature={onEachStation}
          />
        )}

        <MapFocus operator={operator} stations={stations} focusStation={focusStation} />
      </MapContainer>
    </div>
  );
}