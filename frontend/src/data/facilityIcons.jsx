import React from 'react';

// Easy adjust of 4 values to resize map pin icons without touching StationMap.jsx
export const PIN_ICON_CONFIG = {
  mapPinSize: 26,      // SVG size inside squircle map pins (was 19; try 24–28)
  sonarPinSize: 20,    // SVG size inside pulsing Oasis / Crowded circles (was 16)
  mapStrokeWidth: 2.3, // Bolder line weight for map pins (was 1.95)
  hudStrokeWidth: 2.0, // Slightly lighter weight for small 13–14px HUD buttons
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
  // Clean geometric warning triangle for crowded bottlenecks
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
  // Rolling carry-on suitcase for Big Bag loadout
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
  // Crisp checkmark for active filter chips
  check: `
    <path d="M4.5 12.5l4.8 4.8L19.5 7" />
  `,
  // Clean reset loop arrow
  reset: `
    <path d="M4.2 12a7.8 7.8 0 1 1 2.3 5.5" />
    <path d="M4.2 7.2V12H9" />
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
  text.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\u2600-\u27BF\s]+/gu, '').trim() || text;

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

export const getFacilitySvgMarkup = (key, size = PIN_ICON_CONFIG.mapPinSize, strokeWidth) => {
  const inner = SVG_PATHS[key] || SVG_PATHS.elevator;
  const sw = strokeWidth ?? (size >= 20 ? PIN_ICON_CONFIG.mapStrokeWidth : PIN_ICON_CONFIG.hudStrokeWidth);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
};

export function FacilityIcon({ facility, iconKey, size = 16, strokeWidth, className = '' }) {
  const key = iconKey || resolveIconKey(facility);
  return (
    <span
      className={`inline-svg-icon ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: getFacilitySvgMarkup(key, size, strokeWidth) }}
    />
  );
}