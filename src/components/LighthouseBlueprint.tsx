import React from 'react';
import { LighthouseSpec } from '../data/lighthouses';

interface BlueprintProps {
  lighthouse: LighthouseSpec;
}

export const LighthouseBlueprint: React.FC<BlueprintProps> = ({ lighthouse }) => {
  const s = lighthouse.silhouette;

  return (
    <svg
      viewBox="0 0 320 410"
      style={{ width: '100%', height: 'auto', maxHeight: '380px', display: 'block' }}
      role="img"
      aria-label={`Архитектурный чертёж: ${lighthouse.name}`}
    >
      <defs>
        <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(236, 231, 220, 0.08)"
            strokeWidth="0.6"
          />
        </pattern>
        <radialGradient id="lanternFlash" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={lighthouse.characteristicCode.includes(' R ') ? '#ff644c' : '#ffd275'}
            stopOpacity="0.9"
          />
          <stop
            offset="100%"
            stopColor={lighthouse.characteristicCode.includes(' R ') ? '#ff644c' : '#ffd275'}
            stopOpacity="0"
          />
        </radialGradient>
      </defs>

      <rect width="320" height="410" fill="url(#bpGrid)" />

      {/* Center axis */}
      <line
        x1="160"
        y1="26"
        x2="160"
        y2="375"
        stroke="rgba(236, 231, 220, 0.24)"
        strokeDasharray="4 4"
        strokeWidth="0.9"
      />

      {/* Sea level datum */}
      <line x1="20" y1="358" x2="300" y2="358" stroke="#ece7dc" strokeWidth="1" strokeOpacity="0.5" />
      <path
        d="M 22 365 Q 40 361 58 365 T 94 365 T 130 365 T 166 365 T 202 365 T 238 365 T 274 365 T 298 365"
        fill="none"
        stroke="rgba(236, 231, 220, 0.28)"
        strokeWidth="0.9"
      />

      {/* Architectural Silhouettes */}
      {s === 'aniva' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* Rock islet Sivuchya */}
          <polygon points="62,358 84,324 118,312 204,312 238,328 258,358" />
          {/* Oval concrete bastion */}
          <rect x="116" y="254" width="88" height="58" />
          <line x1="116" y1="274" x2="204" y2="274" />
          <line x1="116" y1="294" x2="204" y2="294" />
          {/* Cylindrical concrete shaft */}
          <polygon points="134,116 186,116 194,254 126,254" />
          {/* Windows */}
          <rect x="155" y="146" width="10" height="14" />
          <rect x="155" y="184" width="10" height="14" />
          <rect x="155" y="220" width="10" height="14" />
          {/* Gallery & Lantern */}
          <rect x="128" y="106" width="64" height="10" />
          <rect x="142" y="76" width="36" height="30" />
          <path d="M 140 76 Q 160 56 180 76 Z" fill="rgba(212, 166, 82, 0.25)" />
        </g>
      )}

      {s === 'tolbukhin' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* Stone island foundation */}
          <polygon points="74,358 86,326 234,326 246,358" />
          {/* Service annex */}
          <rect x="98" y="294" width="38" height="32" />
          {/* Tapered cylindrical brick shaft */}
          <polygon points="140,118 180,118 192,326 128,326" />
          <line x1="136" y1="168" x2="184" y2="168" />
          <line x1="133" y1="220" x2="187" y2="220" />
          <line x1="130" y1="272" x2="190" y2="272" />
          {/* Gallery & domed red lantern */}
          <rect x="132" y="108" width="56" height="10" />
          <rect x="144" y="78" width="32" height="30" />
          <path d="M 142 78 Q 160 54 178 78 Z" fill="rgba(229, 89, 63, 0.35)" />
        </g>
      )}

      {s === 'cordouan' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* Wide Renaissance circular rampart */}
          <polygon points="72,358 82,306 238,306 248,358" />
          {/* First tier */}
          <rect x="120" y="246" width="80" height="60" />
          {/* Second tier */}
          <polygon points="130,180 190,180 196,246 124,246" />
          {/* Third tapered shaft */}
          <polygon points="140,114 180,114 186,180 134,180" />
          {/* Balustrades */}
          <line x1="114" y1="246" x2="206" y2="246" strokeWidth="2" />
          <line x1="124" y1="180" x2="196" y2="180" strokeWidth="2" />
          {/* Lantern */}
          <rect x="132" y="104" width="56" height="10" />
          <rect x="144" y="72" width="32" height="32" />
          <polygon points="142,72 160,46 178,72" fill="rgba(212, 166, 82, 0.25)" />
        </g>
      )}

      {s === 'bellrock' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* Submerged reef */}
          <path d="M 76 358 Q 160 340 244 358" />
          {/* Parabolic wave-deflecting tower */}
          <path d="M 118 352 Q 138 250 142 114 L 178 114 Q 182 250 202 352 Z" />
          {/* Dovetail masonry rings */}
          <line x1="124" y1="322" x2="196" y2="322" />
          <line x1="130" y1="286" x2="190" y2="286" />
          <line x1="136" y1="244" x2="184" y2="244" />
          <line x1="140" y1="190" x2="180" y2="190" />
          {/* Gallery & lantern */}
          <rect x="134" y="104" width="52" height="10" />
          <rect x="144" y="76" width="32" height="28" />
          <path d="M 142 76 Q 160 54 178 76 Z" fill="rgba(212, 166, 82, 0.25)" />
        </g>
      )}

      {s === 'lajument' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* Storm rock */}
          <polygon points="68,358 92,326 150,316 226,328 248,358" />
          {/* Massive octagonal granite plinth */}
          <polygon points="122,226 198,226 212,324 108,324" />
          <line x1="160" y1="226" x2="160" y2="324" />
          {/* Cylindrical granite shaft */}
          <polygon points="136,116 184,116 190,226 130,226" />
          {/* Gallery & red dome */}
          <rect x="128" y="106" width="64" height="10" />
          <rect x="144" y="76" width="32" height="30" />
          <path d="M 142 76 Q 160 54 178 76 Z" fill="rgba(229, 89, 63, 0.42)" />
        </g>
      )}

      {s === 'hercules' && (
        <g stroke="#ece7dc" strokeWidth="1.25" fill="rgba(236, 231, 220, 0.08)">
          {/* High coastal cliff plateau */}
          <polygon points="44,358 64,296 256,296 276,358" />
          {/* Square Roman core with neoclassical stone casing */}
          <rect x="122" y="138" width="76" height="158" />
          {/* Diagonal Roman ramp-trace ribs */}
          <line x1="122" y1="296" x2="198" y2="242" />
          <line x1="198" y1="242" x2="122" y2="190" />
          <line x1="122" y1="190" x2="198" y2="138" />
          {/* Octagonal upper stage */}
          <rect x="136" y="106" width="48" height="32" />
          {/* Lantern */}
          <rect x="144" y="76" width="32" height="30" />
          <path d="M 142 76 Q 160 54 178 76 Z" fill="rgba(212, 166, 82, 0.25)" />
        </g>
      )}

      {/* Focal Plane Marker & Beacon Glow */}
      <circle cx="160" cy="91" r="26" fill="url(#lanternFlash)" />
      <circle cx="160" cy="91" r="4" fill="#fff3d1" />

      {/* Dimension lines on left/right */}
      <g stroke="rgba(212, 166, 82, 0.72)" strokeWidth="0.9">
        {/* Tower height dimension */}
        <line x1="48" y1="76" x2="48" y2="358" />
        <line x1="43" y1="76" x2="140" y2="76" strokeDasharray="3 3" />
        <line x1="43" y1="358" x2="72" y2="358" />

        {/* Focal plane axis */}
        <line x1="190" y1="91" x2="288" y2="91" strokeDasharray="3 3" />
      </g>

      <g
        fontFamily="'JetBrains Mono', monospace"
        fontSize="9.5"
        fill="#d4a652"
      >
        <text x="54" y="218" transform="rotate(-90 54 218)">
          H = {lighthouse.towerHeightM} M
        </text>
        <text x="206" y="84">ФОКУС {lighthouse.focalPlaneM} M</text>
        <text x="24" y="388" fill="rgba(236, 231, 220, 0.6)">
          УРОВЕНЬ МОРЯ (0.0 M)
        </text>
      </g>
    </svg>
  );
};
