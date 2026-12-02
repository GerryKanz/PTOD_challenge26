<<<<<<< HEAD
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import {MapContainer, TileLayer, GeoJSON, useMap} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapStyles.css';
import StationDetail from './StationDetail';
import { STATIONS, useOverpassStation, useStationCongestion, translateOdptStatus } from './hooks/useOverpassStation';

const FILTER_CHIPS = [
  { id: 'mobility', label: '🛗♿🪜 Step-Free & Lifts' },
  { id: 'bench', label: '🌿 Rest Oases' },
  { id: 'locker', label: '🛅 Coin Lockers' },
  { id: 'baby', label: '🍼 Baby Rooms' },
];

const STATION_META = {
  tokyo: {
    westSide: '⬅ MARUNOUCHI SIDE',
    eastSide: 'YAESU SIDE ➡',
    lines1F: ['🛤️ Chuo Rapid (Tr 1•2)', '🛤️ Yamanote (Tr 3•6)', '🚄 Shinkansen (Tr 14•23)'],
    exits1F: ['🚪 Marunouchi Central Exit', '🚪 Marunouchi North Exit', '🚪 Yaesu Central Exit', '🚪 Yaesu North Exit'],
    exitsB1: ['🚪 Exit B1 (Marunouchi)', '🚪 Exit B2 (Otemachi)', '🚪 Yaesu Exit 1', '🚪 Gransta South Exit'],
    deepLines: ['🚇 B5F Sobu Rapid (N\'EX)', '🚇 B5F Keiyo Line (Disney)']
  },
  shinjuku: {
    westSide: '⬅ WEST GATE SIDE',
    eastSide: 'EAST GATE SIDE ➡',
    lines1F: ['🛤️ Saikyo Line (Tr 1•4)', '🛤️ Chuo Rapid (Tr 7•12)', '🛤️ Yamanote (Tr 13•16)'],
    exits1F: ['🚪 West Ground Exit', '🚪 South Step-Free Exit', '🚪 East Central Exit', '🚪 Miraina Tower Gate'],
    exitsB1: ['🚪 Exit B1 (Subnade)', '🚪 Exit B12 (East Metro)', '🚪 West Oedo Exit', '🚪 Marunouchi B1F Gate'],
    deepLines: ['🚇 B5F Toei Oedo Line', '🚇 B3F Keio New Line']
  },
  shibuya: {
    westSide: '⬅ HACHIKO / 109 SIDE',
    eastSide: 'HIKARIE EAST SIDE ➡',
    lines1F: ['🛤️ Yamanote Outer (Tr 1)', '🛤️ Yamanote Inner (Tr 2)', '🛤️ Saikyo / N\'EX (Tr 3•4)'],
    exits1F: ['🚪 Hachiko Square Exit', '🚪 West Bus Exit', '🚪 East Hikarie Exit', '🚪 South Stream Exit'],
    exitsB1: ['🚪 Exit A1 (109 Pass)', '🚪 Exit A8 (Hachiko B1F)', '🚪 Exit B1 (Metro)', '🚪 Exit C2 (Stream)'],
    deepLines: ['🚇 B5F Toyoko & Fukutoshin', '🚇 B3F Den-en-toshi & Hanzomon']
  },
  ikebukuro: {
    westSide: '⬅ WEST (TOBU) SIDE',
    eastSide: 'EAST (SEIBU) SIDE ➡',
    lines1F: ['🛤️ Saikyo Line (Tr 1•4)', '🛤️ Yamanote (Tr 5•8)', '🛤️ Seibu Surface Line'],
    exits1F: ['🚪 West Central Exit', '🚪 Metropolitan Gate', '🚪 East Seibu Exit', '🚪 North Exit 20a'],
    exitsB1: ['🚪 Exit C1 (West Echika)', '🚪 Exit 35 (Sunshine)', '🚪 Exit 39 (South)', '🚪 Marunouchi B1F Gate'],
    deepLines: ['🚇 B4F Fukutoshin Line', '🚇 B2F Yurakucho Line']
  },
  ueno: {
    westSide: '⬅ PARK / ZOO SIDE',
    eastSide: 'HIROKOJI EAST SIDE ➡',
    lines1F: ['🛤️ Yamanote (Tr 1•4)', '🛤️ Joban Line (Tr 5•9)', '🛤️ Tracks 13•17 Hall'],
    exits1F: ['🚪 Park Gate Exit', '🚪 Hirokoji Exit', '🚪 Asakusa Exit', '🚪 Central Ground Exit'],
    exitsB1: ['🚪 Exit 1 (Ginza Line)', '🚪 Exit 5a (Hibiya)', '🚪 Exit 7 (Keisei)', '🚪 Shinobazu B1F Exit'],
    deepLines: ['🚇 B4F Shinkansen Deep Hall', '🚇 B2F Metro Concourse']
  }
};

const formatFloor = (lvl) => {
  if (lvl === 'ALL') return 'All Floors';
  const n = parseFloat(lvl);
  if (n === 0) return '1F';
  return n > 0 ? `${n + 1}F` : `B${Math.abs(n)}F`;
};

const getFloorColor = (lvl) => {
  const n = parseFloat(lvl);
  if (n === 0) return '#10b981';
  if (n > 0) return '#38bdf8';
  if (n === -1) return '#f59e0b';
  if (n === -2) return '#ea580c';
  return '#8b5cf6';
};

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

  const getBreathabilityDot = (lvl) => {
    const n = parseFloat(lvl);
    const isBusy = stationDetail?.congestion?.busy_level === 'busy';
    const hasDelay = (stationDetail?.congestion?.live_delay_minutes || 0) > 0;
    if (n === -1 && (isBusy || hasDelay)) return '🔴';
    if (n === 0 && isBusy) return '🟡';
    return '🟢';
  };

  // Initialize 3D Camera (dragPan locked so icons never slide out of place/stay locked in)
  useEffect(() => {
    const triggerRedraw = () => setCameraTick((t) => t + 1);

    if (!mapRef.current) {
      const [lat, lon] = STATIONS.tokyo.coords;
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: { version: 8, sources: {}, layers: [] },
        center: [lon, lat],
        zoom: 17.35,
        pitch: 56,
        bearing: -12,
        dragPan: false,
        antialias: true
      });
      map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
      mapRef.current = map;
    }

    const map = mapRef.current;
    map.on('move', triggerRedraw);
    map.on('rotate', triggerRedraw);
    map.on('zoom', triggerRedraw);
    map.on('load', triggerRedraw);
    triggerRedraw();

    return () => {
      map.off('move', triggerRedraw);
      map.off('rotate', triggerRedraw);
      map.off('zoom', triggerRedraw);
      map.off('load', triggerRedraw);
    };
  }, []);

  // Smoothly Rotate on Floor or Station Switch
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const [lat, lon] = STATIONS[station].coords;
    const floorBearing = selectedFloor === 'ALL' ? 0 : parseFloat(selectedFloor) * 16 - 12;
    map.easeTo({
      center: [lon, lat],
      zoom: 17.35,
      pitch: 56,
      bearing: floorBearing,
      duration: 750
    });
  }, [station, selectedFloor]);

  // Render Locked Markers, Paid/Free Badges, "YOU" Puck & Clickable Amenities
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    const fillColor = getFloorColor(selectedFloor === 'ALL' ? '0' : selectedFloor);

    // "📍 YOU" Location Puck at User's Tapped Starting Point
    if (startSpot) {
      const puckEl = document.createElement('div');
      puckEl.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; pointer-events:none;">
          <div style="background:#2563eb; color:#fff; font-size:9.5px; font-weight:900; padding:2px 7px; border-radius:999px; border:1.5px solid #fff; margin-bottom:3px; white-space:nowrap; box-shadow:0 4px 10px rgba(0,0,0,0.6);">
            📍 YOU (${startSpot.isPaid ? '🎟️ Paid Zone' : '🆓 Free Zone'})
          </div>
          <div class="you-are-here-puck"></div>
        </div>
      `;
      const m = new maplibregl.Marker({ element: puckEl, draggable: false }).setLngLat(startSpot.coords).addTo(map);
      markersRef.current.push(m);
    }

    if (showLabels) {
      sideSigns.forEach((side) => {
        const el = document.createElement('div');
        el.style.cssText = `background:${side.bg}; color:#ffffff; border:2px solid ${side.border}; padding:5px 12px; border-radius:999px; font-size:11px; font-weight:900; white-space:nowrap; pointer-events:none; box-shadow:0 6px 16px rgba(0,0,0,0.75);`;
        el.innerText = side.text;
        const m = new maplibregl.Marker({ element: el }).setLngLat(side.coords).addTo(map);
        markersRef.current.push(m);
      });

      // Clickable Exit Badges: Tap to set as your "📍 Start Here" spot
      exitBadges.forEach((ex) => {
        const isCurrentStart = startSpot?.name === ex.text;
        const el = document.createElement('div');
        el.style.cssText = `background:${isCurrentStart ? '#2563eb' : '#facc15'}; color:${isCurrentStart ? '#ffffff' : '#0f172a'}; border:2px solid #ffffff; padding:4px 10px; border-radius:8px; font-size:10.5px; font-weight:900; white-space:nowrap; cursor:pointer; box-shadow:0 4px 14px rgba(0,0,0,0.75);`;
        el.innerText = isCurrentStart ? `📍 Start: ${ex.text}` : `${ex.text} (🆓 Free)`;
        el.onclick = (e) => {
          e.stopPropagation();
          setStartSpot({ name: ex.text, coords: ex.coords, isPaid: ex.isPaid });
          if (!targetDest && pointFacilities.length > 0) {
            const elev = pointFacilities.find(f => f.properties.isElevator) || pointFacilities[0];
            setTargetDest({ name: elev.properties.name, icon: elev.properties.icon, coords: elev.geometry.coordinates, isPaid: true });
          }
        };
        const m = new maplibregl.Marker({ element: el }).setLngLat(ex.coords).addTo(map);
        markersRef.current.push(m);
      });

      // Room Labels with Paid vs. Free Zone Tag (Tap any label to set Start Spot)
      roomLabels.forEach((lbl) => {
        const el = document.createElement('div');
        const zoneTag = lbl.isPaid ? '🎟️ Paid' : '🆓 Free';
        el.style.cssText = `background:rgba(15,23,42,0.95); color:#ffffff; border:2px solid ${lbl.color}; padding:3px 9px; border-radius:8px; font-size:10.5px; font-weight:800; white-space:nowrap; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.65);`;
        el.innerHTML = `${lbl.name} <span style="background:${lbl.isPaid ? '#be185d' : '#047857'}; padding:1px 5px; border-radius:4px; font-size:9px; margin-left:4px;">${zoneTag}</span>`;
        el.onclick = (e) => {
          e.stopPropagation();
          setStartSpot({ name: lbl.name, coords: lbl.coords, isPaid: lbl.isPaid });
        };
        const m = new maplibregl.Marker({ element: el }).setLngLat(lbl.coords).addTo(map);
        markersRef.current.push(m);
      });
    }

    // Facility Pins (Tap any pin to route directly to it from your Start Spot)
    pointFacilities.forEach((fac) => {
      const [lon, lat] = fac.geometry.coordinates;
      const isSonar = fac.properties.isSonar;
      const sonarClass = fac.properties.sonarType === 'crowded' ? 'sonar-crowded' : 'sonar-oasis';
      const isTarget = targetDest?.name === fac.properties.name;

      const el = document.createElement('div');
      el.innerHTML = isSonar
        ? `<div class="sonar-wrapper ${sonarClass}"><div class="sonar-ring"></div><div class="sonar-core">${fac.properties.sonarType === 'crowded' ? '⚠️' : '🌿'}</div></div>`
        : `<div class="depth-ring-pin" style="background:${isTarget ? '#2563eb' : fillColor}; border-color:#ffffff; transform:${isTarget ? 'scale(1.22)' : 'scale(1)'}; cursor:pointer;">${fac.properties.icon || '🛗'}</div>`;

      el.onclick = (e) => {
        if (fac.properties.sonarType === 'crowded') return;
        e.stopPropagation();
        setTargetDest({
          name: fac.properties.name,
          icon: fac.properties.icon || '🌿',
          coords: [lon, lat],
          isPaid: fac.properties.category !== 'locker'
        });
      };

      const marker = new maplibregl.Marker({ element: el, draggable: false }).setLngLat([lon, lat]).addTo(map);
      markersRef.current.push(marker);
    });
  }, [sideSigns, exitBadges, pointFacilities, roomLabels, selectedFloor, showLabels, startSpot, targetDest]);

  const projectPt = (lon, lat) => {
    if (!mapRef.current) return { x: -1000, y: -1000 };
    return mapRef.current.project([lon, lat]);
  };

  // Builds a smooth step-free corridor path between Starting Point and Target Amenity (steering around center bottleneck!)
  const activeRoutePoints = useMemo(() => {
    if (!startSpot || !targetDest) return null;
    const [sLon, sLat] = startSpot.coords;
    const [tLon, tLat] = targetDest.coords;
    const stLat = STATIONS[station].coords[0];
    // Route along the North or South interconnecting corridor to avoid center crowd
    const safeCorridorLat = (sLat + tLat) / 2 >= stLat ? stLat + 0.00068 : stLat - 0.00068;
    return [
      [sLon, sLat],
      [sLon, safeCorridorLat],
      [tLon, safeCorridorLat],
      [tLon, tLat]
    ];
  }, [startSpot, targetDest, station]);

  const firstStatus = stationDetail?.service_status?.[0];
  const translatedLineAlert = translateOdptStatus(firstStatus?.status, firstStatus?.railway);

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
      </div>
    </div>
  );
}