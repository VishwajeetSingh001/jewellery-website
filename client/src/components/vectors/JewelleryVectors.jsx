import React from 'react';

/**
 * Geometric Diamond & Sunburst Brand Crest SVG
 */
export function BrandCrest({ className = 'w-9 h-9', color = '#C8A253' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke={color} strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="32" cy="32" r="23" stroke={color} strokeWidth="1" />
      {/* Sunburst rays */}
      <path
        d="M32 4V11M32 53V60M4 32H11M53 32H60M12.2 12.2L17.2 17.2M46.8 46.8L51.8 51.8M51.8 12.2L46.8 17.2M17.2 46.8L12.2 51.8"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Faceted Diamond */}
      <path
        d="M23 23H41L47 30L32 47L17 30L23 23Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M17 30H47M23 23L27 30L32 47L37 30L41 23" stroke={color} strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Symmetrical Editorial Filigree Divider SVG
 */
export function FiligreeDivider({ className = 'w-64 h-6', color = '#C8A253' }) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 14H108M172 14H272"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M96 14C103 7 110 7 118 14C110 21 103 21 96 14Z"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M184 14C177 7 170 7 162 14C170 21 177 21 184 14Z"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M140 4L148 14L140 24L132 14L140 4Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.3"
      />
      <circle cx="125" cy="14" r="1.8" fill={color} />
      <circle cx="155" cy="14" r="1.8" fill={color} />
    </svg>
  );
}

/**
 * Custom Fine-Line Category Vector Icons
 */
export function CategoryVector({ iconKey = 'ring', className = 'w-8 h-8', color = 'currentColor' }) {
  switch (iconKey) {
    case 'ring':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="29" r="12" stroke={color} strokeWidth="1.6" />
          <circle cx="24" cy="29" r="8.5" stroke={color} strokeWidth="1" strokeOpacity="0.6" />
          <path
            d="M19 10H29L33 14.5L24 21L15 14.5L19 10Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M15 14.5H33M24 10V21" stroke={color} strokeWidth="1" />
        </svg>
      );
    case 'necklace':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 10C11 24 17 31 24 31C31 31 37 24 37 10"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M15 10C15 20 19 26 24 26C29 26 33 20 33 10"
            stroke={color}
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <path
            d="M24 31L28 36L24 41L20 36L24 31Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="28" r="1.5" fill={color} />
          <circle cx="31" cy="28" r="1.5" fill={color} />
        </svg>
      );
    case 'earrings':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="12" r="3" stroke={color} strokeWidth="1.5" />
          <path d="M16 15V21" stroke={color} strokeWidth="1.3" />
          <path
            d="M16 21C19.5 26 20.5 31 16 37C11.5 31 12.5 26 16 21Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="12" r="3" stroke={color} strokeWidth="1.5" />
          <path d="M32 15V21" stroke={color} strokeWidth="1.3" />
          <path
            d="M32 21C35.5 26 36.5 31 32 37C27.5 31 28.5 26 32 21Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bracelet':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="25" rx="15" ry="9" stroke={color} strokeWidth="1.6" />
          <ellipse cx="24" cy="25" rx="11.5" ry="6" stroke={color} strokeWidth="1" strokeOpacity="0.6" />
          <circle cx="24" cy="34" r="2.2" fill={color} />
          <circle cx="16" cy="32.5" r="1.5" fill={color} />
          <circle cx="32" cy="32.5" r="1.5" fill={color} />
        </svg>
      );
    case 'bridal':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 32L13 17L20 24L24 12L28 24L35 17L39 32H9Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M11 36H37" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="9" r="2" fill={color} />
          <circle cx="13" cy="14" r="1.5" fill={color} />
          <circle cx="35" cy="14" r="1.5" fill={color} />
        </svg>
      );
  }
}

/**
 * Hallmark & Atelier Trust Seal Vector
 */
export function HallmarkSeal({ type = 'hallmark', className = 'w-14 h-14' }) {
  const gold = '#C8A253';
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" stroke={gold} strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="32" cy="32" r="22" stroke={gold} strokeWidth="1.2" />
      {type === 'hallmark' && (
        <>
          <path d="M32 16L44 22V32C44 40 38.5 46 32 49C25.5 46 20 40 20 32V22L32 16Z" stroke={gold} strokeWidth="1.5" />
          <path d="M27 32L30.5 35.5L38 27.5" stroke={gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'diamond' && (
        <>
          <path d="M22 23H42L47 30L32 46L17 30L22 23Z" stroke={gold} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M17 30H47M22 23L27 30L32 46L37 30L42 23" stroke={gold} strokeWidth="1.1" />
        </>
      )}
      {type === 'vault' && (
        <>
          <rect x="20" y="21" width="24" height="22" rx="3" stroke={gold} strokeWidth="1.5" />
          <circle cx="32" cy="32" r="5" stroke={gold} strokeWidth="1.5" />
          <path d="M32 27V37M27 32H37" stroke={gold} strokeWidth="1.2" />
        </>
      )}
      {type === 'exchange' && (
        <>
          <path d="M21 27C23 22 27.5 19 33 19C39 19 43.5 23 44.5 28" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M43 37C41 42 36.5 45 31 45C25 45 20.5 41 19.5 36" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M41 25L45 29L48 24" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 39L19 35L16 40" stroke={gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

/**
 * Precision Gemstone Cut Diagram Vector
 */
export function DiamondFacetDiagram({ className = 'w-28 h-28', color = '#C8A253' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <polygon points="60,10 95,30 110,60 95,90 60,110 25,90 10,60 25,30" stroke={color} strokeWidth="1.3" />
      <polygon points="60,26 82,38 92,60 82,82 60,94 38,82 28,60 38,38" stroke={color} strokeWidth="1" strokeOpacity="0.8" />
      <polygon points="60,42 74,50 74,70 60,78 46,70 46,50" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      <path
        d="M60 10V42M95 30L74 50M110 60H74M95 90L74 70M60 110V78M25 90L46 70M10 60H46M25 30L46 50"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.55"
      />
    </svg>
  );
}
