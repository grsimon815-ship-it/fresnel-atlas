import React from 'react';

export const HeroOpticsPlate: React.FC = () => {
  return (
    <div className="hero-plate-frame">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid rgba(236, 231, 220, 0.16)',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.7rem',
          letterSpacing: '0.08em',
          color: 'rgba(236, 231, 220, 0.72)'
        }}
      >
        <span>FIG. 01 · РАЗРЕЗ I ПОРЯДКА</span>
        <span>f = 920 MM · n = 1.52</span>
      </div>

      <svg
        viewBox="0 0 560 400"
        style={{ width: '100%', height: 'auto', display: 'block', flex: 1 }}
        role="img"
        aria-label="Схема ступенчатой линзы Френеля первого порядка в разрезе"
      >
        <defs>
          <pattern id="chartGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(236, 231, 220, 0.08)"
              strokeWidth="0.7"
            />
          </pattern>
          <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#f2aa38" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#f2aa38" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#f2aa38" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <rect width="560" height="400" fill="url(#chartGrid)" />

        {/* Collimated beams right & left */}
        <polygon points="294,108 560,108 560,292 294,292" fill="url(#beamGrad)" />
        <polygon points="266,108 0,108 0,292 266,292" fill="url(#beamGrad)" opacity="0.55" />

        {/* Optical axis & vertical focal axis */}
        <line
          x1="20"
          y1="200"
          x2="540"
          y2="200"
          stroke="rgba(236, 231, 220, 0.32)"
          strokeDasharray="6 4"
          strokeWidth="1"
        />
        <line
          x1="280"
          y1="26"
          x2="280"
          y2="374"
          stroke="rgba(236, 231, 220, 0.28)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />

        {/* Ray traces from focal flame (280,200) */}
        {[122, 146, 170, 200, 230, 254, 278].map((y, idx) => (
          <g key={idx}>
            <line
              x1="280"
              y1="200"
              x2="338"
              y2={y}
              stroke="#f2aa38"
              strokeWidth="1.05"
              strokeOpacity="0.75"
            />
            <line
              x1="338"
              y1={y}
              x2="545"
              y2={y}
              stroke="#f2aa38"
              strokeWidth="1.1"
              strokeOpacity="0.82"
            />
            <line
              x1="280"
              y1="200"
              x2="222"
              y2={y}
              stroke="#f2aa38"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <line
              x1="222"
              y1={y}
              x2="15"
              y2={y}
              stroke="#f2aa38"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
          </g>
        ))}

        {/* Upper & Lower Catadioptric Prisms (Right & Left) */}
        {[0, 1, 2, 3].map((step) => {
          const dy = step * 17;
          const xR = 330 - step * 11;
          const xL = 230 + step * 11;
          const yTop = 122 - dy;
          const yBot = 278 + dy;
          return (
            <g key={`prism-${step}`} stroke="#ece7dc" strokeWidth="1.15" fill="rgba(236, 231, 220, 0.14)">
              <polygon points={`${xR},${yTop} ${xR + 14},${yTop + 4} ${xR + 4},${yTop + 13}`} />
              <polygon points={`${xR},${yBot} ${xR + 14},${yBot - 4} ${xR + 4},${yBot - 13}`} />
              <polygon points={`${xL},${yTop} ${xL - 14},${yTop + 4} ${xL - 4},${yTop + 13}`} />
              <polygon points={`${xL},${yBot} ${xL - 14},${yBot - 4} ${xL - 4},${yBot - 13}`} />
            </g>
          );
        })}

        {/* Central Dioptric Bullseye + Stepped Rings */}
        <g stroke="#ece7dc" strokeWidth="1.35" fill="rgba(236, 231, 220, 0.18)">
          {/* Right stepped lens */}
          <path d="M 338 178 Q 350 200 338 222 L 333 222 L 333 178 Z" />
          <polygon points="333,156 344,162 344,176 333,176" />
          <polygon points="333,224 344,224 344,238 333,244" />
          <polygon points="333,136 342,143 342,154 333,154" />
          <polygon points="333,246 342,246 342,257 333,264" />

          {/* Left stepped lens */}
          <path d="M 222 178 Q 210 200 222 222 L 227 222 L 227 178 Z" />
          <polygon points="227,156 216,162 216,176 227,176" />
          <polygon points="227,224 216,224 216,238 227,244" />
          <polygon points="227,136 218,143 218,154 227,154" />
          <polygon points="227,246 218,246 218,257 227,264" />
        </g>

        {/* Brass Ring Frame & Mercury Float Pedestal */}
        <rect x="242" y="328" width="76" height="10" fill="none" stroke="#d4a652" strokeWidth="1.3" />
        <rect x="260" y="338" width="40" height="30" fill="none" stroke="rgba(236, 231, 220, 0.4)" strokeWidth="1.1" />
        <line x1="252" y1="368" x2="308" y2="368" stroke="rgba(236, 231, 220, 0.55)" strokeWidth="1.2" />

        {/* Central Focal Burner */}
        <line x1="280" y1="210" x2="280" y2="328" stroke="#d4a652" strokeWidth="2.2" />
        <circle cx="280" cy="200" r="14" fill="rgba(242, 170, 56, 0.22)" />
        <circle cx="280" cy="200" r="5.5" fill="#ffc04d" stroke="#fff3d6" strokeWidth="1" />

        {/* Engineering annotations */}
        <g
          fontFamily="'JetBrains Mono', monospace"
          fontSize="10"
          fill="rgba(236, 231, 220, 0.72)"
        >
          <text x="360" y="88">КАТАДИОПТРИЧЕСКАЯ КОРОНА</text>
          <text x="360" y="194">ДИОПТРИЧЕСКИЙ ПОЯС</text>
          <text x="360" y="314">НИЖНИЕ ПРИЗМЫ</text>
          <text x="292" y="191" fill="#ffc04d">F₀</text>
        </g>
      </svg>

      <div className="hero-plate-caption">
        <span>ОГЮСТЕН ФРЕНЕЛЬ · ПАРИЖ, 1822</span>
        <span>КПД СБОРА ЛУЧЕЙ ≈ 83%</span>
      </div>
    </div>
  );
};
