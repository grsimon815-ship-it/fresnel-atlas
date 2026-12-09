import React from 'react';
import { LIGHTHOUSES } from '../data/lighthouses';
import { LighthouseBlueprint } from './LighthouseBlueprint';

interface LighthouseDossierProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const LighthouseDossier: React.FC<LighthouseDossierProps> = ({
  selectedId,
  onSelect
}) => {
  const active = LIGHTHOUSES.find((item) => item.id === selectedId) ?? LIGHTHOUSES[0];

  return (
    <div className="dossier-layout">
      <div className="dossier-list" role="tablist" aria-label="Выбор маяка в архиве">
        {LIGHTHOUSES.map((lh) => {
          const isActive = lh.id === active.id;
          return (
            <button
              key={lh.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`dossier-tab ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(lh.id)}
            >
              <div className="dossier-tab-meta">
                <span>{lh.index}</span>
                <span>{lh.characteristicCode}</span>
              </div>
              <div className="dossier-tab-title">{lh.name}</div>
              <div style={{ fontSize: '0.78rem', opacity: isActive ? 0.8 : 0.66 }}>
                {lh.region}
              </div>
            </button>
          );
        })}
      </div>

      <div className="dossier-detail" role="tabpanel">
        <div className="blueprint-pane">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.68rem',
              letterSpacing: '0.07em',
              color: 'rgba(236, 231, 220, 0.68)'
            }}
          >
            <span>ЧЕРТЁЖ ФАСАДА</span>
            <span>{active.yearBuilt}</span>
          </div>

          <LighthouseBlueprint lighthouse={active} />

          <div
            style={{
              borderTop: '1px solid rgba(236, 231, 220, 0.16)',
              paddingTop: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.7rem',
              color: 'rgba(236, 231, 220, 0.72)'
            }}
          >
            {active.coordinates}
          </div>
        </div>

        <div className="monograph-pane">
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.08em',
                color: 'var(--signal)',
                marginBottom: '6px'
              }}
            >
              {active.index} · ДОСЬЕ ОБЪЕКТА · {active.yearBuilt}
            </div>
            <h3
              className="font-serif"
              style={{
                margin: '0 0 6px',
                fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                fontWeight: 600,
                lineHeight: 1.05
              }}
            >
              {active.name}
            </h3>
            <div style={{ color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
              {active.region} · Архитектор / инженер: {active.architect}
            </div>
          </div>

          <div className="dossier-specs-grid">
            <div className="dossier-spec-item">
              <div className="spec-label">Высота башни</div>
              <div className="spec-value tabular">{active.towerHeightM} м</div>
            </div>
            <div className="dossier-spec-item">
              <div className="spec-label">Фокальная плоскость</div>
              <div className="spec-value tabular">{active.focalPlaneM} м</div>
            </div>
            <div className="dossier-spec-item">
              <div className="spec-label">Оптический аппарат</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{active.lensOrder}</div>
            </div>
            <div className="dossier-spec-item">
              <div className="spec-label">Характеристика огня</div>
              <div className="font-mono" style={{ fontSize: '0.9rem', color: 'var(--signal)' }}>
                {active.characteristicCode}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                {active.characteristicDesc}
              </div>
            </div>
          </div>

          <p style={{ margin: 0, lineHeight: 1.65, fontSize: '0.98rem' }}>{active.summary}</p>

          <div
            style={{
              padding: '14px 16px',
              borderLeft: '2px solid var(--signal)',
              backgroundColor: 'var(--paper-alt)',
              fontSize: '0.9rem',
              lineHeight: 1.58,
              color: 'var(--ink-muted)'
            }}
          >
            <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>
              Инженерная заметка:{' '}
            </strong>
            {active.engineeringNote}
          </div>
        </div>
      </div>
    </div>
  );
};
