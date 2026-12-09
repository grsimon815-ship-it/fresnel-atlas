import React, { useState } from 'react';
import { LIGHTHOUSES } from '../data/lighthouses';

export const HorizonCalculator: React.FC = () => {
  const [lighthouseHeightM, setLighthouseHeightM] = useState<number>(40);
  const [observerHeightM, setObserverHeightM] = useState<number>(12);

  // Standard maritime geographic range formula with atmospheric refraction (k ≈ 0.13):
  // D (nautical miles) = 2.08 * (sqrt(h1) + sqrt(h2))
  const dLighthouse = 2.08 * Math.sqrt(lighthouseHeightM);
  const dObserver = 2.08 * Math.sqrt(observerHeightM);
  const totalRangeNm = dLighthouse + dObserver;
  const totalRangeKm = totalRangeNm * 1.852;

  // Visual mapping on SVG Earth arc
  const cx = 290;
  const cy = 620;
  const earthR = 450;

  const angleLh = -0.34 - (lighthouseHeightM / 120) * 0.08;
  const angleObs = 0.24 + (observerHeightM / 35) * 0.07;

  const lhBaseX = cx + Math.sin(angleLh) * earthR;
  const lhBaseY = cy - Math.cos(angleLh) * earthR;
  const towerVisualLen = 18 + (lighthouseHeightM / 120) * 44;
  const lhTopX = cx + Math.sin(angleLh) * (earthR + towerVisualLen);
  const lhTopY = cy - Math.cos(angleLh) * (earthR + towerVisualLen);

  const obsBaseX = cx + Math.sin(angleObs) * earthR;
  const obsBaseY = cy - Math.cos(angleObs) * earthR;
  const obsVisualLen = 10 + (observerHeightM / 35) * 26;
  const obsTopX = cx + Math.sin(angleObs) * (earthR + obsVisualLen);
  const obsTopY = cy - Math.cos(angleObs) * (earthR + obsVisualLen);

  // Tangent point on Earth surface
  const ratio = dLighthouse / totalRangeNm;
  const tangentAngle = angleLh + (angleObs - angleLh) * ratio;
  const tanX = cx + Math.sin(tangentAngle) * earthR;
  const tanY = cy - Math.cos(tangentAngle) * earthR;

  return (
    <div className="horizon-grid">
      <div className="horizon-svg-wrap">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.7rem',
            letterSpacing: '0.07em',
            color: 'rgba(236, 231, 220, 0.72)'
          }}
        >
          <span>ГЕОГРАФИЧЕСКАЯ ДАЛЬНОСТЬ (С УЧЁТОМ РЕФРАКЦИИ)</span>
          <span>D = 2.08·(√h₁ + √h₂)</span>
        </div>

        <svg
          viewBox="0 0 580 280"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Схема кривизны Земли и линии видимости маяка до горизонта"
        >
          {/* Sea horizon curved arc */}
          <circle
            cx={cx}
            cy={cy}
            r={earthR}
            fill="rgba(24, 56, 74, 0.55)"
            stroke="rgba(236, 231, 220, 0.45)"
            strokeWidth="1.5"
          />

          {/* Line of sight tangent */}
          <line
            x1={lhTopX}
            y1={lhTopY}
            x2={obsTopX}
            y2={obsTopY}
            stroke="#ffc04d"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />

          {/* Tangent point marker */}
          <circle cx={tanX} cy={tanY} r="4" fill="#e5593f" stroke="#ece7dc" strokeWidth="1" />
          <line
            x1={tanX}
            y1={tanY}
            x2={tanX}
            y2={tanY - 34}
            stroke="rgba(229, 89, 63, 0.7)"
            strokeWidth="1"
          />
          <text
            x={tanX}
            y={tanY - 40}
            textAnchor="middle"
            fill="#e5593f"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10"
          >
            ГОРИЗОНТ
          </text>

          {/* Lighthouse tower */}
          <line
            x1={lhBaseX}
            y1={lhBaseY}
            x2={lhTopX}
            y2={lhTopY}
            stroke="#ece7dc"
            strokeWidth="4"
          />
          <circle cx={lhTopX} cy={lhTopY} r="5.5" fill="#ffc04d" />
          <text
            x={lhTopX}
            y={lhTopY - 14}
            textAnchor="middle"
            fill="#ece7dc"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10"
          >
            h₁ = {lighthouseHeightM} М
          </text>

          {/* Observer ship mast */}
          <line
            x1={obsBaseX}
            y1={obsBaseY}
            x2={obsTopX}
            y2={obsTopY}
            stroke="#d4a652"
            strokeWidth="3"
          />
          <circle cx={obsTopX} cy={obsTopY} r="3.5" fill="#ece7dc" />
          <text
            x={obsTopX}
            y={obsTopY - 14}
            textAnchor="middle"
            fill="#d4a652"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10"
          >
            h₂ = {observerHeightM} М
          </text>

          {/* Sub-distances d1 & d2 */}
          <text
            x={(lhTopX + tanX) / 2 - 14}
            y={Math.min(lhTopY, tanY) - 18}
            textAnchor="middle"
            fill="rgba(255, 192, 77, 0.88)"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10.5"
          >
            d₁ = {dLighthouse.toFixed(1)} миль
          </text>
          <text
            x={(obsTopX + tanX) / 2 + 18}
            y={Math.min(obsTopY, tanY) - 18}
            textAnchor="middle"
            fill="rgba(255, 192, 77, 0.88)"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10.5"
          >
            d₂ = {dObserver.toFixed(1)} миль
          </text>
        </svg>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.7rem',
            color: 'rgba(236, 231, 220, 0.64)'
          }}
        >
          <span>1 МОРСКАЯ МИЛЯ = 1 852 М</span>
          <span>R⊕ ≈ 6 371 КМ</span>
        </div>
      </div>

      <div className="horizon-controls">
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="lh-height">Фокальная высота огня (h₁)</label>
            <span className="control-value">{lighthouseHeightM} м</span>
          </div>
          <input
            id="lh-height"
            type="range"
            className="draft-slider"
            min={5}
            max={120}
            step={1}
            value={lighthouseHeightM}
            onChange={(e) => setLighthouseHeightM(Number(e.target.value))}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
            {LIGHTHOUSES.map((lh) => (
              <button
                key={lh.id}
                type="button"
                onClick={() => setLighthouseHeightM(lh.focalPlaneM)}
                className="btn-secondary"
                style={{
                  padding: '4px 8px',
                  fontSize: '0.68rem',
                  borderColor:
                    lighthouseHeightM === lh.focalPlaneM ? 'var(--signal)' : 'var(--rule)'
                }}
              >
                {lh.name.replace('Маяк ', '')} ({lh.focalPlaneM}м)
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <div className="control-header">
            <label htmlFor="obs-height">Высота мостика судна (h₂)</label>
            <span className="control-value">{observerHeightM} м</span>
          </div>
          <input
            id="obs-height"
            type="range"
            className="draft-slider"
            min={2}
            max={35}
            step={0.5}
            value={observerHeightM}
            onChange={(e) => setObserverHeightM(Number(e.target.value))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Шлюпка: ~2 м · Парусная яхта: ~4 м · Мостик контейнеровоза: 22–32 м.
          </span>
        </div>

        <div className="optical-readout">
          <div>
            <div className="spec-label">Дальность видимости</div>
            <div className="spec-value tabular" style={{ color: 'var(--signal)' }}>
              {totalRangeNm.toFixed(1)} миль
            </div>
          </div>
          <div>
            <div className="spec-label">В километрах</div>
            <div className="spec-value tabular">{totalRangeKm.toFixed(1)} км</div>
          </div>
        </div>
      </div>
    </div>
  );
};
