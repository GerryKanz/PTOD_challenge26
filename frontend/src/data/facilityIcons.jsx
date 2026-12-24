import React from 'react';

const SVG_PATHS = {
  // Modern JIS-style elevator cabin + up/down directional arrows
  elevator: `
    <rect x="3.5" y="4.5" width="11" height="15" rx="2.5" fill="currentColor" fill-opacity="0.16" />
    <circle cx="9" cy="9.2" r="1.5" fill="currentColor" stroke="none" />
    <path d="M6.6 16.2v-1.6a2.4 2.4 0 0 1 4.8 0v1.6" />
    <path d="M18.5 6.8l2.3 3.2h-4.6z" fill="currentColor" stroke="none" />
    <path d="M18.5 17.2l2.3-3.2h-4.6z" fill="currentColor" stroke="none" />
  `,
  // Smooth step-free incline ramp with upward glide vector
  slope: `
    <path d="M3 19h18V9.5L3 19z" fill="currentColor" fill-opacity="0.2" stroke="none" />
    <path d="M3 19h18" />
    <path d="M3 19L21 9.5" />
    <path d="M6.5 13l6-3.2" />
    <path d="M10.2 8.7l2.5 1-0.9 2.4" />
  `,
  // Diagonal transit escalator profile
  escalator: `
    <path d="M4.5 18.5a2 2 0 0 1 0-4h2.8l7.4-7.5h4.8a2 2 0 0 1 0 4h-2.8l-7.4 7.5H4.5z" fill="currentColor" fill-opacity="0.18" />
    <circle cx="11.2" cy="6.6" r="1.5" fill="currentColor" stroke="none" />
    <path d="M10.4 11.4V9.8a1.1 1.1 0 0 1 2.2 0v0.3" />
  `,
  // Minimalist stroller silhouette for Baby & Nursing Room / Stroller Loadout
  baby: `
    <path d="M5.5 10.5h12.5l-1.4 5a2 2 0 0 1-1.9 1.5H8.8a2 2 0 0 1-1.9-1.5l-1.4-5z" fill="currentColor" fill-opacity="0.2" />
    <path d="M12 10.5V5.8a5.5 4.7 0 0 1 5.8 4.7" />
    <path d="M5.5 10.5L4 6.8H2.2" />
    <circle cx="8.8" cy="19.6" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="15.2" cy="19.6" r="1.5" fill="currentColor" stroke="none" />
  `,
  // Suitcase inside a modern coin locker frame with key indicator
  locker: `
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fill-opacity="0.14" />
    <rect x="7.5" y="10.2" width="9" height="6.5" rx="1.3" />
    <path d="M10 10.2V8.8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.4" />
    <circle cx="16.8" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
  `,
  // Serene botanical leaf emblem for Quiet Rest Oases
  oasis: `
    <path d="M19.2 4.8c-5.6 0-11.2 2.8-13.2 9.6-.8 2.6 1.2 4.4 3.5 4.4 6.8-2 9.7-7.6 9.7-14z" fill="currentColor" fill-opacity="0.22" />
    <path d="M5.5 19.5c3-3.5 6.4-6.9 10.4-10.2" />
  `,
  // Clean geometric warning triangle for crowded bottlenecks
  crowded: `
    <path d="M12 4.2L3.6 19h16.8L12 4.2z" fill="currentColor" fill-opacity="0.22" />
    <path d="M12 9.8v4.3" />
    <circle cx="12" cy="16.8" r="1.05" fill="currentColor" stroke="none" />
  `,
  // Step-free concourse corridor with forward chevron
  corridor: `
    <path d="M6 19.5L9 4.5" />
    <path d="M18 19.5l-3-15" />
    <path d="M12 15.5V8.5" />
    <path d="M9.6 11L12 8.5 14.4 11" />
  `,
  // Standard traveler compass / balanced mode
  standard: `
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.14" />
    <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="currentColor" stroke="none" />
  `,
  // Rolling carry-on suitcase for Big Bag loadout
  luggage: `
    <rect x="6.5" y="7.5" width="11" height="12" rx="2.2" fill="currentColor" fill-opacity="0.18" />
    <path d="M9.5 7.5V5.2a1.2 1.2 0 0 1 1.2-1.2h2.6a1.2 1.2 0 0 1 1.2 1.2v2.3" />
    <path d="M10 11v5" />
    <path d="M14 11v5" />
    <circle cx="8.8" cy="20.6" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15.2" cy="20.6" r="1.1" fill="currentColor" stroke="none" />
  `,
  // Modern JIS-style accessibility / Step-Free wheelchair emblem
  wheelchair: `
    <circle cx="10.2" cy="5.4" r="1.6" fill="currentColor" stroke="none" />
    <path d="M10.2 8.2v4.6h5.1l1.9 4.4" />
    <path d="M10.2 10.6h3.8" />
    <path d="M13.5 16.4a4.4 4.4 0 1 1-5.6-4.2" />
  `,
  // Crisp checkmark for active filter chips
  check: `
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  `,
  // Clean reset loop arrow
  reset: `
    <path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3" />
    <path d="M4.5 7.5V12H9" />
  `
};

export const HUD_ICON_MAP = {
  // Loadout mode IDs
  all: 'standard',
  stroller: 'baby',
  luggage: 'luggage',
  wheelchair: 'wheelchair',
  // Filter chip IDs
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

export const getFacilitySvgMarkup = (key, size = 19) => {
  const inner = SVG_PATHS[key] || SVG_PATHS.elevator;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
};

export function FacilityIcon({ facility, iconKey, size = 16, className = '' }) {
  const key = iconKey || resolveIconKey(facility);
  return (
    <span
      className={`inline-svg-icon ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: getFacilitySvgMarkup(key, size) }}
    />
  );
}