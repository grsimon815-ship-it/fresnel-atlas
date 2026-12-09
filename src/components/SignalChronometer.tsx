import React, { useEffect, useRef, useState } from 'react';
import { evaluateBeaconAtTime, LIGHTHOUSES } from '../data/lighthouses';

interface SignalChronometerProps {
  onSelectLighthouse: (id: string) => void;
}

export const SignalChronometer: React.FC<SignalChronometerProps> = ({
  onSelectLighthouse
}) => {
  const [running, setRunning] = useState<boolean>(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const lastFrameRef = useRef<number | null>(null);
  const speedRef = useRef<number>(speed);
  speedRef.current = speed;

  useEffect(() => {
    if (!running) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = (now - lastFrameRef.current) / 1000;
        setElapsedSec((prev) => prev + dt * speedRef.current);
      }
      lastFrameRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running]);

  return (
    <div className="chronometer-wrap">
      <div className="chronometer-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span
            className="font-mono"
            style={{ fontSize: '0.78rem', letterSpacing: '0.07em', color: 'var(--ink)' }}
          >
            ХРОНОМЕТР ВАХТЫ · T+{elapsedSec.toFixed(1)} S
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '7px 12px' }}
            onClick={() => setRunning((r) => !r)}
          >
            {running ? 'Пауза' : 'Пуск'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '7px 12px' }}
            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
          >
            Скорость {speed}×
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '7px 12px' }}
            onClick={() => setElapsedSec(0)}
          >
            Сброс
          </button>
        </div>
      </div>

      <div className="signal-table">
        <div className="signal-row header-row">
          <span>Огонь</span>
          <span>Маяк · Акватория</span>
          <span>Код МАМС</span>
          <span>Циклограмма периода</span>
          <span style={{ textAlign: 'right' }}>Дальность</span>
        </div>

        {LIGHTHOUSES.map((lh) => {
          const state = evaluateBeaconAtTime(lh.pattern, lh.periodSec, elapsedSec);
          const coreColor = state.color === 'red' ? '#ff543d' : '#ffcb63';

          let acc = 0;
          return (
            <div className="signal-row" key={lh.id}>
              <div>
                <div
                  className="beacon-lamp"
                  title={state.lit ? 'Свечение' : 'Затмение'}
                  style={{
                    boxShadow: state.lit
                      ? `0 0 18px ${state.color === 'red' ? 'rgba(255,84,61,0.55)' : 'rgba(255,203,99,0.55)'}`
                      : 'none'
                  }}
                >
                  <span
                    className="beacon-core"
                    style={{
                      backgroundColor: state.lit ? coreColor : 'rgba(236, 231, 220, 0.16)',
                      transform: state.lit ? 'scale(1.25)' : 'scale(0.8)',
                      opacity: state.lit ? 1 : 0.4
                    }}
                  />
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectLighthouse(lh.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    color: 'var(--ink)',
                    cursor: 'pointer',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.3rem',
                    fontWeight: 600
                  }}
                >
                  {lh.name} →
                </button>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{lh.region}</div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: '0.84rem', fontWeight: 500 }}>
                  {lh.characteristicCode}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  T = {lh.periodSec} с
                </div>
              </div>

              <div className="phase-cell">
                <div className="phase-track" aria-label={`Циклограмма ${lh.characteristicCode}`}>
                  {lh.pattern.map((seg, idx) => {
                    const leftPct = (acc / lh.periodSec) * 100;
                    const widthPct = (seg.durationSec / lh.periodSec) * 100;
                    acc += seg.durationSec;
                    if (!seg.lit) return null;
                    return (
                      <div
                        key={idx}
                        className="phase-pulse"
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.max(1.5, widthPct)}%`,
                          backgroundColor:
                            seg.color === 'red' ? 'var(--beam-red)' : 'var(--beam)'
                        }}
                      />
                    );
                  })}
                  <div
                    className="phase-cursor"
                    style={{ left: `${state.phaseProgress * 100}%` }}
                  />
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span className="font-mono" style={{ fontSize: '0.84rem' }}>
                  {lh.rangeNm} миль
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
