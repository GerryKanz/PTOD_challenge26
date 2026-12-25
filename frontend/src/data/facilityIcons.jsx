import React from 'react';

// Adjust these 4 values anytime to resize map pin icons without touching StationMap.jsx
export const PIN_ICON_CONFIG = {
  mapPinSize: 26,      // SVG size inside squircle map pins (try 24–28)
  sonarPinSize: 20,    // SVG size inside pulsing Oasis / Crowded circles
  mapStrokeWidth: 2.3, // Bolder line weight for map pins
  hudStrokeWidth: 2.0, // Slightly lighter weight for small HUD & label icons
};

const SVG_PATHS = {
  // Modern JIS-style elevator cabin + up/down directional arrows
  elevator: `
    <rect x="2.5" y="3.5" width="12.5" height="17" rx="2.8" fill="currentColor" fill-opacity="0.18" />
    <circle cx="8.75" cy="8.8" r="1.75" fill="currentColor" stroke="none" />
    <path d="M5.8 16.8v-1.8a2.95 2.95 0 0 1 5.9 0v1.8" />
    <path d="M19.2 6.2l2.6 3.8h-5.2z" fill="currentColor" stroke="none" />
    <path d="M19.2 17.8l2.6-3.8h-5.2z" fill="currentColor" stroke="none" />
  `,
  // Smooth step-free incline ramp with prominent upward glide arrow
  slope: `
    <path d="M2.5 19.5h19V7.5L2.5 19.5z" fill="currentColor" fill-opacity="0.22" stroke="none" />
    <path d="M2.5 19.5h19" />
    <path d="M2.5 19.5L21.5 7.5" />
    <path d="M6.2 12.2l7-4.4" />
    <path d="M10.2 6.5l3.5 0.9-0.9 3.4" />
  `,
  // Enlarged diagonal transit escalator profile with clear rider figure
  escalator: `
    <path d="M4.2 19.5a2.1 2.1 0 0 1 0-4.2h3.0l8.0-8.0h4.6a2.1 2.1 0 0 1 0 4.2h-2.9l-8.0 8.0H4.2z" fill="currentColor" fill-opacity="0.22" />
    <circle cx="10.8" cy="5.5" r="1.8" fill="currentColor" stroke="none" />
    <path d="M9.6 12.1V9.3a1.3 1.3 0 0 1 2.6 0v0.5" />
  `,
  // Larger, centered stroller silhouette for Baby & Nursing Room / Stroller Loadout
  baby: `
    <path d="M5.5 10.2h15l-1.8 5.6a2.2 2.2 0 0 1-2.1 1.6H9.2a2.2 2.2 0 0 1-2.1-1.6l-1.6-5.6z" fill="currentColor" fill-opacity="0.22" />
    <path d="M13 10.2V4.6a7.2 5.6 0 0 1 7.5 5.6" />
    <path d="M5.5 10.2L3.8 6.2H2.2" />
    <circle cx="9.6" cy="20.2" r="1.75" fill="currentColor" stroke="none" />
    <circle cx="16.4" cy="20.2" r="1.75" fill="currentColor" stroke="none" />
  `,
  // Expanded suitcase & coin locker frame with key indicator
  locker: `
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.4" fill="currentColor" fill-opacity="0.16" />
    <rect x="6.5" y="9.8" width="11" height="7.6" rx="1.6" fill="currentColor" fill-opacity="0.22" />
    <path d="M9.5 9.8V8.1a1.2 1.2 0 0 1 1.2-1.2h2.6a1.2 1.2 0 0 1 1.2 1.2v1.7" />
    <circle cx="17.8" cy="6.2" r="1.3" fill="currentColor" stroke="none" />
  `,
  // Serene botanical leaf emblem for Quiet Rest Oases
  oasis: `
    <path d="M20.2 3.8c-6.2 0-12.4 3.1-14.6 10.6-.9 2.9 1.3 4.8 3.9 4.8 7.5-2.2 10.7-8.4 10.7-15.4z" fill="currentColor" fill-opacity="0.22" />
    <path d="M4.8 20.2c3.3-3.9 7.1-7.6 11.5-11.2" />
  `,
  // Geometric warning triangle for crowded bottlenecks & delays
  crowded: `
    <path d="M12 3.4L2.8 19.6h18.4L12 3.4z" fill="currentColor" fill-opacity="0.22" />
    <path d="M12 9.4v4.8" />
    <circle cx="12" cy="17.1" r="1.2" fill="currentColor" stroke="none" />
  `,
  // Step-free concourse corridor with forward chevron
  corridor: `
    <path d="M5.5 20L8.8 4" />
    <path d="M18.5 20L15.2 4" />
    <path d="M12 16V8" />
    <path d="M9.2 10.8L12 8l2.8 2.8" />
  `,
  // Standard traveler compass / balanced mode
  standard: `
    <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14" />
    <polygon points="16.2,7.8 13.5,13.5 7.8,16.2 10.5,10.5" fill="currentColor" stroke="none" />
  `,
  // Compass / Heads-Up indicator
  compass: `
    <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14" />
    <polygon points="15.8,8.2 13.6,13.6 8.2,15.8 10.4,10.4" fill="currentColor" stroke="none" />
  `,
  // Rolling carry-on suitcase for Big Bag
  luggage: `
    <rect x="6" y="7.2" width="12" height="12.6" rx="2.4" fill="currentColor" fill-opacity="0.18" />
    <path d="M9.2 7.2V4.8a1.2 1.2 0 0 1 1.2-1.2h3.2a1.2 1.2 0 0 1 1.2 1.2v2.4" />
    <path d="M9.8 10.8v5.4" />
    <path d="M14.2 10.8v5.4" />
    <circle cx="8.6" cy="21" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="15.4" cy="21" r="1.2" fill="currentColor" stroke="none" />
  `,
  // Modern JIS-style accessibility / Step-Free wheelchair emblem
  wheelchair: `
    <circle cx="10.2" cy="5.2" r="1.7" fill="currentColor" stroke="none" />
    <path d="M10.2 8.2v4.8h5.3l2 4.6" />
    <path d="M10.2 10.6h4" />
    <path d="M13.6 16.5a4.6 4.6 0 1 1-5.8-4.4" />
  `,
  // Sharp checkmark for active filter chips
  check: `
    <path d="M4.5 12.5l4.8 4.8L19.5 7" />
  `,
  // Simple reset loop arrow
  reset: `
    <path d="M4.2 12a7.8 7.8 0 1 1 2.3 5.5" />
    <path d="M4.2 7.2V12H9" />
  `,
  // JIS station exit doorway + exit arrow
  exit: `
    <path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10" />
    <path d="M14.5 7.5L19.5 12l-5 4.5" />
    <path d="M9 12h10.5" />
  `,
  // Modern Shinkansen bullet train nose profile
  shinkansen: `
    <path d="M3 16.5h15.2c2.1 0 3.3-1.2 3.3-2.6 0-1.6-1.9-3.7-5.1-5.1L11.8 7H3v9.5z" fill="currentColor" fill-opacity="0.2" />
    <path d="M3 12.5h12.5" />
    <path d="M13 8.8l3.6 2.1" />
    <path d="M2.5 19.5h19" />
  `,
  // Front-facing commuter train (Yamanote / JR / Metro)
  train: `
    <rect x="5" y="3.5" width="14" height="14" rx="3" fill="currentColor" fill-opacity="0.18" />
    <path d="M5 11.5h14" />
    <circle cx="8.5" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
    <path d="M8 17.5l-2 3" />
    <path d="M16 17.5l2 3" />
  `,
  // IC Ticket Gate emblem
  gate: `
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="currentColor" fill-opacity="0.18" />
    <path d="M3.5 10.2h17" />
    <path d="M8 14.5h4.5" />
  `,
  // Omiyage / Souvenir Gift Box landmark
  gift: `
    <rect x="4" y="10" width="16" height="10.5" rx="2" fill="currentColor" fill-opacity="0.18" />
    <rect x="3" y="6.5" width="18" height="3.5" rx="1" />
    <path d="M12 6.5v14" />
    <path d="M12 6.5C10.5 3.8 7.2 3.8 7.5 6.5" />
    <path d="M12 6.5C13.5 3.8 16.8 3.8 16.5 6.5" />
  `,
  // Department store / Retail building landmark
  store: `
    <rect x="4" y="4.5" width="16" height="16" rx="2" fill="currentColor" fill-opacity="0.16" />
    <path d="M8.5 8.5h2M13.5 8.5h2M8.5 12.5h2M13.5 12.5h2" />
    <path d="M10 20.5v-4h4v4" />
  `,
  // Cafe / Coffee cup landmark
  coffee: `
    <path d="M4.5 9h11.5v5.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5V9z" fill="currentColor" fill-opacity="0.2" />
    <path d="M16 10h2.2a2.3 2.3 0 0 1 0 4.6H16" />
    <path d="M7.5 5.8c0-1 .8-1.5.8-2.3M11.5 5.8c0-1 .8-1.5.8-2.3" />
  `,
  // Meeting bell landmark (Silver Bell / Gin no Suzu)
  bell: `
    <path d="M18 15.5H6l1.5-2.5V10a4.5 4.5 0 0 1 9 0v3l1.5 2.5z" fill="currentColor" fill-opacity="0.2" />
    <path d="M10.2 18.2a2 2 0 0 0 3.6 0" />
    <path d="M12 4.2v1.3" />
  `,
  // Generic transit monument / meeting landmark pin
  landmark: `
    <path d="M12 20.5s6.5-5.2 6.5-10.2a6.5 6.5 0 1 0-13 0c0 5 6.5 10.2 6.5 10.2z" fill="currentColor" fill-opacity="0.2" />
    <circle cx="12" cy="10.2" r="2.2" fill="currentColor" stroke="none" />
  `,
  // Geometric directional arrows
  arrowLeft: `
    <path d="M19 12H5.5" />
    <path d="M11 6.5L5.5 12 11 17.5" />
  `,
  arrowRight: `
    <path d="M5 12h13.5" />
    <path d="M13 6.5L18.5 12 13 17.5" />
  `,
  // Rotatable pointer arrow for Edge Magnets (points right at 0deg)
  navArrow: `
    <polygon points="4,5 20,12 4,19 8.2,12" fill="currentColor" stroke="none" />
  `,
  // Vertical floor & collapse chevrons
  chevronUp: `
    <path d="M6.5 14.5L12 9l5.5 5.5" />
  `,
  chevronDown: `
    <path d="M6.5 9.5L12 15l5.5-5.5" />
  `,
  // HUD Search magnifying glass
  search: `
    <circle cx="11" cy="11" r="6.8" fill="currentColor" fill-opacity="0.12" />
    <path d="M16.2 16.2L20.5 20.5" />
  `,
  // Live ODPT Intel bar-chart icon
  intel: `
    <path d="M4.5 19.5V13.5" />
    <path d="M9.5 19.5V8.5" />
    <path d="M14.5 19.5V11.5" />
    <path d="M19.5 19.5V5.5" />
  `,
  // Floor checklist / directory list icon
  list: `
    <path d="M8.5 6.5h11" />
    <path d="M8.5 12h11" />
    <path d="M8.5 17.5h11" />
    <circle cx="4.8" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="4.8" cy="12" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="4.8" cy="17.5" r="1.15" fill="currentColor" stroke="none" />
  `,
  // Calm Zen concentric ripple emblem
  zen: `
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
  `,
  // Map signage / labels toggle tag
  tag: `
    <path d="M11.5 4.5H5.5a1 1 0 0 0-1 1v6l8.2 8.2a1.5 1.5 0 0 0 2.1 0l4.9-4.9a1.5 1.5 0 0 0 0-2.1L11.5 4.5z" fill="currentColor" fill-opacity="0.18" />
    <circle cx="8.2" cy="8.2" r="1.2" fill="currentColor" stroke="none" />
  `,
  // Hub star
  star: `
    <polygon points="12,3.5 14.7,9 20.8,9.8 16.4,14.1 17.5,20.2 12,17.2 6.5,20.2 7.6,14.1 3.2,9.8 9.3,9" fill="currentColor" fill-opacity="0.24" />
  `,
  // Clear close X
  close: `
    <path d="M6.5 6.5l11 11" />
    <path d="M17.5 6.5l-11 11" />
  `,
  // Stacked 3D map layers badge
  layers: `
    <polygon points="12,4 20.5,8.5 12,13 3.5,8.5" fill="currentColor" fill-opacity="0.2" />
    <path d="M3.5 12.8L12 17.3l8.5-4.5" />
    <path d="M3.5 16.8L12 21.3l8.5-4.5" />
  `,
  // Zoomed-out cluster icon
  cluster: `
    <circle cx="9" cy="9" r="3.2" fill="currentColor" fill-opacity="0.25" />
    <circle cx="16.2" cy="10.5" r="2.5" fill="currentColor" fill-opacity="0.2" />
    <circle cx="11.8" cy="16.2" r="2.8" fill="currentColor" fill-opacity="0.25" />
  `
};

export const HUD_ICON_MAP = {
  all: 'standard',
  stroller: 'baby',
  luggage: 'luggage',
  wheelchair: 'wheelchair',
  mobility: 'elevator',
  bench: 'oasis',
  locker: 'locker',
  baby: 'baby'
};

export const stripEmojiPrefix = (text = '') =>
  text.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\u2600-\u27BF\u2139\s]+/gu, '').trim() || text;

export const resolveIconKey = (item = {}) => {
  if (!item) return 'elevator';
  if (item.sonarType === 'crowded') return 'crowded';
  if (item.sonarType === 'oasis') return 'oasis';
  if (item.isElevator) return 'elevator';

  const text = `${item.kind || ''} ${item.category || ''} ${item.name || ''}`.toLowerCase();
  if (text.includes('elevator') || text.includes('lift')) return 'elevator';
  if (text.includes('escalator')) return 'escalator';
  if (text.includes('slope') || text.includes('ramp')) return 'slope';
  if (text.includes('baby') || text.includes('nursing') || text.includes('diaper') || text.includes('stroller')) return 'baby';
  if (text.includes('locker')) return 'locker';
  if (text.includes('oasis') || text.includes('bench') || text.includes('lounge') || text.includes('terrace') || text.includes('rest')) return 'oasis';
  if (text.includes('corridor') || text.includes('walkway')) return 'corridor';
  if (text.includes('crowd') || text.includes('bottleneck')) return 'crowded';
  return 'elevator';
};

export const resolveRoomIconKey = (name = '') => {
  const t = name.toLowerCase();
  if (t.includes('shinkansen') || t.includes('bullet') || t.includes('🚄') || t.includes('🚅')) return 'shinkansen';
  if (t.includes('gate') || t.includes('ticket') || t.includes('🎟')) return 'gate';
  if (t.includes('mall') || t.includes('shop') || t.includes('gransta') || t.includes('🛍')) return 'store';
  if (t.includes('oasis') || t.includes('lounge') || t.includes('terrace') || t.includes('seating') || t.includes('rest')) return 'oasis';
  if (t.includes('bell') || t.includes('銀の鈴')) return 'bell';
  if (t.includes('track') || t.includes('tr ') || t.includes('tr.') || t.includes('yamanote') || t.includes('chuo') || t.includes('keihin') || t.includes('subway') || t.includes('metro') || t.includes('line') || t.includes('plat')) return 'train';
  return 'corridor';
};

export const getTransitAccentColor = (name = '') => {
  const t = name.toLowerCase();
  if (t.includes('yamanote')) return '#80c241';
  if (t.includes('shinkansen')) return '#38bdf8';
  if (t.includes('chuo')) return '#f97316';
  if (t.includes('keihin') || t.includes('yokosuka') || t.includes('sobu')) return '#0ea5e9';
  if (t.includes('subway') || t.includes('metro') || t.includes('marunouchi')) return '#a78bfa';
  if (t.includes('gate')) return '#f59e0b';
  if (t.includes('oasis') || t.includes('lounge') || t.includes('terrace')) return '#10b981';
  return null;
};

export const resolveLandmarkIconKey = (lm = {}) => {
  const raw = `${lm.icon || ''} ${lm.label || ''} ${lm.ja || ''} ${lm.name || ''}`.toLowerCase();
  if (raw.includes('☕') || raw.includes('coffee') || raw.includes('cafe') || raw.includes('starbucks')) return 'coffee';
  if (raw.includes('🎁') || raw.includes('gift') || raw.includes('souvenir') || raw.includes('omiyage') || raw.includes('character')) return 'gift';
  if (raw.includes('🏬') || raw.includes('🛍') || raw.includes('daimaru') || raw.includes('store') || raw.includes('mall') || raw.includes('gransta') || raw.includes('kitte')) return 'store';
  if (raw.includes('🔔') || raw.includes('bell') || raw.includes('銀の鈴')) return 'bell';
  if (raw.includes('🎟') || raw.includes('gate') || raw.includes('改札')) return 'gate';
  if (raw.includes('🚪') || raw.includes('exit') || raw.includes('口')) return 'exit';
  if (raw.includes('🚅') || raw.includes('shinkansen')) return 'shinkansen';
  if (raw.includes('🚃') || raw.includes('🚇') || raw.includes('train') || raw.includes('line')) return 'train';
  return 'landmark';
};

export const getFacilitySvgMarkup = (key, size = PIN_ICON_CONFIG.mapPinSize, strokeWidth) => {
  const inner = SVG_PATHS[key] || SVG_PATHS.elevator;
  const sw = strokeWidth ?? (size >= 20 ? PIN_ICON_CONFIG.mapStrokeWidth : PIN_ICON_CONFIG.hudStrokeWidth);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
};

export function FacilityIcon({ facility, iconKey, size = 16, strokeWidth, className = '', style }) {
  const key = iconKey || resolveIconKey(facility);
  return (
    <span
      className={`inline-svg-icon ${className}`}
      style={{ width: size, height: size, ...style }}
      dangerouslySetInnerHTML={{ __html: getFacilitySvgMarkup(key, size, strokeWidth) }}
    />
  );
}