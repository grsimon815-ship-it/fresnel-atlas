import React, { useEffect, useRef, useState } from 'react';

type OpticMode = 'fresnel' | 'parabolic' | 'bare';

export const OpticalBench: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<OpticMode>('fresnel');
  const [focalOffsetMm, setFocalOffsetMm] = useState<number>(0);
  const [fogDensity, setFogDensity] = useState<number>(18);
  const [catadioptricEnabled, setCatadioptricEnabled] = useState<boolean>(true);
  const [showAngles, setShowAngles] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(400, Math.floor(rect.width));
      const h = Math.max(420, Math.floor(rect.height));

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background dark sea slate
      ctx.fillStyle = '#09141c';
      ctx.fillRect(0, 0, w, h);

      // Fine hydrographic grid
      ctx.strokeStyle = 'rgba(236, 231, 220, 0.06)';
      ctx.lineWidth = 1;
      const gridStep = 32;
      for (let x = 0; x < w; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }

      const centerY = h * 0.52;
      const lensX = Math.min(210, w * 0.34);
      const nominalFocalPx = 88;
      const sourceX = lensX - nominalFocalPx + focalOffsetMm * 0.45;
      const sourceY = centerY;

      // Optical Axis
      ctx.strokeStyle = 'rgba(236, 231, 220, 0.25)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(20, centerY);
      ctx.lineTo(w - 20, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Atmospheric Fog Gradient overlay on beam path
      const fogAlpha = (fogDensity / 100) * 0.52;
      if (fogAlpha > 0.01) {
        const fogGrad = ctx.createLinearGradient(lensX, 0, w, 0);
        fogGrad.addColorStop(0, `rgba(176, 196, 206, ${fogAlpha * 0.15})`);
        fogGrad.addColorStop(0.5, `rgba(176, 196, 206, ${fogAlpha * 0.55})`);
        fogGrad.addColorStop(1, `rgba(176, 196, 206, ${fogAlpha})`);
        ctx.fillStyle = fogGrad;
        ctx.fillRect(lensX, 0, w - lensX, h);
      }

      // Ray Tracing Parameters
      const rayCount = 29;
      const minAngle = -Math.PI * 0.44;
      const maxAngle = Math.PI * 0.44;
      const attenuationK = 0.0007 + (fogDensity / 100) * 0.0055;

      const drawAttenuatedRay = (
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        baseAlpha: number
      ) => {
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const endAlpha = Math.max(0.02, baseAlpha * Math.exp(-attenuationK * dist));
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(255, 192, 77, ${baseAlpha})`);
        grad.addColorStop(1, `rgba(255, 192, 77, ${endAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };

      const lensHalfH = 128;
      const dioptricHalfH = 62;

      for (let i = 0; i < rayCount; i++) {
        const t = i / (rayCount - 1);
        const theta = minAngle + t * (maxAngle - minAngle);

        if (mode === 'bare') {
          const rayLen = w * 1.1;
          const endX = sourceX + Math.cos(theta) * rayLen;
          const endY = sourceY + Math.sin(theta) * rayLen;
          drawAttenuatedRay(sourceX, sourceY, endX, endY, 0.55);
          continue;
        }

        if (mode === 'parabolic') {
          // Parabolic reflector behind lamp at x = sourceX - 42
          // Rays heading backward reflect forward; forward rays escape uncollimated!
          const forwardEndX = sourceX + Math.cos(theta) * w;
          const forwardEndY = sourceY + Math.sin(theta) * w;
          drawAttenuatedRay(sourceX, sourceY, forwardEndX, forwardEndY, 0.28);

          // Reflected backward rays
          const backTheta = Math.PI + theta * 0.85;
          const pVertexX = lensX - nominalFocalPx - 34;
          const hitY = sourceY + Math.sin(backTheta) * 58;
          const hitX = pVertexX + Math.pow(hitY - sourceY, 2) / (4 * 34);
          if (Math.abs(hitY - sourceY) <= 95) {
            drawAttenuatedRay(sourceX, sourceY, hitX, hitY, 0.6);
            const diverge = (focalOffsetMm / 80) * 0.14 * ((hitY - sourceY) / 95);
            const outX = w;
            const outY = hitY + Math.tan(diverge) * (outX - hitX);
            drawAttenuatedRay(hitX, hitY, outX, outY, 0.52);
          }
          continue;
        }

        // FRESNEL MODE
        const dx = lensX - sourceX;
        const hitY = sourceY + Math.tan(theta) * dx;
        const absOffset = Math.abs(hitY - centerY);

        if (absOffset <= dioptricHalfH) {
          // Hits Central Dioptric Belt
          drawAttenuatedRay(sourceX, sourceY, lensX, hitY, 0.78);
          // Thin-lens refraction equation: 1/f_eff - 1/s_o -> angular deflection
          const actualDist = Math.max(30, lensX - sourceX);
          const deflectionSlope =
            (hitY - centerY) * (1 / actualDist - 1 / nominalFocalPx);
          const outX = w;
          const outY = hitY + deflectionSlope * (outX - lensX);
          drawAttenuatedRay(lensX, hitY, outX, outY, 0.82);

          if (showAngles && i % 7 === 0) {
            ctx.fillStyle = '#ffc04d';
            ctx.beginPath();
            ctx.arc(lensX, hitY, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (catadioptricEnabled && absOffset <= lensHalfH) {
          // Hits Upper/Lower Catadioptric Crown (Total Internal Reflection)
          const prismStepX = lensX - (absOffset - dioptricHalfH) * 0.25;
          drawAttenuatedRay(sourceX, sourceY, prismStepX, hitY, 0.65);

          // Internal reflection step inside prism
          const reflectX = prismStepX + 10;
          const reflectY = hitY + (hitY < centerY ? -4 : 4);
          drawAttenuatedRay(prismStepX, hitY, reflectX, reflectY, 0.7);

          const actualDist = Math.max(30, prismStepX - sourceX);
          const deflectionSlope =
            (hitY - centerY) * (1 / actualDist - 1 / nominalFocalPx) * 0.92;
          const outX = w;
          const outY = reflectY + deflectionSlope * (outX - reflectX);
          drawAttenuatedRay(reflectX, reflectY, outX, outY, 0.72);
        } else {
          // Escapes above or below the lens housing
          const endX = sourceX + Math.cos(theta) * w;
          const endY = sourceY + Math.sin(theta) * w;
          drawAttenuatedRay(sourceX, sourceY, endX, endY, 0.16);
        }
      }

      // Render Optic Hardware Geometry
      if (mode === 'fresnel') {
        ctx.strokeStyle = '#ece7dc';
        ctx.fillStyle = 'rgba(236, 231, 220, 0.14)';
        ctx.lineWidth = 1.4;

        // Dioptric central bullseye & 4 stepped zones
        ctx.beginPath();
        ctx.moveTo(lensX - 4, centerY - 22);
        ctx.quadraticCurveTo(lensX + 12, centerY, lensX - 4, centerY + 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        [-1, 1].forEach((dir) => {
          [24, 43].forEach((startOff) => {
            const y1 = centerY + dir * startOff;
            const y2 = centerY + dir * (startOff + 17);
            ctx.beginPath();
            ctx.moveTo(lensX - 4, y1);
            ctx.lineTo(lensX + 7, y1 + dir * 3);
            ctx.lineTo(lensX + 7, y2);
            ctx.lineTo(lensX - 4, y2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
        });

        // Catadioptric prisms
        if (catadioptricEnabled) {
          [-1, 1].forEach((dir) => {
            for (let p = 0; p < 4; p++) {
              const offset = dioptricHalfH + 6 + p * 15;
              const px = lensX - p * 4;
              const py = centerY + dir * offset;
              ctx.beginPath();
              ctx.moveTo(px - 6, py);
              ctx.lineTo(px + 9, py + dir * 4);
              ctx.lineTo(px, py + dir * 13);
              ctx.closePath();
              ctx.fillStyle = 'rgba(212, 166, 82, 0.22)';
              ctx.fill();
              ctx.strokeStyle = '#d4a652';
              ctx.stroke();
            }
          });
        }
      } else if (mode === 'parabolic') {
        const pVertexX = lensX - nominalFocalPx - 34;
        ctx.strokeStyle = '#d4a652';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let dy = -95; dy <= 95; dy += 4) {
          const px = pVertexX + (dy * dy) / (4 * 34);
          const py = centerY + dy;
          if (dy === -95) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Lamp Burner + Brass Post
      ctx.strokeStyle = '#d4a652';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sourceX, sourceY + 8);
      ctx.lineTo(sourceX, centerY + 135);
      ctx.stroke();

      // Nominal focal point marker F0
      const f0X = lensX - nominalFocalPx;
      ctx.strokeStyle = '#e5593f';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(f0X, centerY - 14);
      ctx.lineTo(f0X, centerY + 14);
      ctx.stroke();

      ctx.fillStyle = '#e5593f';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText('F₀', f0X - 6, centerY - 18);

      // Burner Glow Core
      const flameGrad = ctx.createRadialGradient(sourceX, sourceY, 1, sourceX, sourceY, 18);
      flameGrad.addColorStop(0, '#fff7e0');
      flameGrad.addColorStop(0.35, '#ffc04d');
      flameGrad.addColorStop(1, 'rgba(255, 192, 77, 0)');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.arc(sourceX, sourceY, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    render();
    const handleResize = () => render();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mode, focalOffsetMm, fogDensity, catadioptricEnabled, showAngles]);

  // Optical telemetry metrics
  const baseCollection =
    mode === 'bare' ? 8 : mode === 'parabolic' ? 41 : catadioptricEnabled ? 83 : 49;
  const focusPenalty = Math.abs(focalOffsetMm) * 0.25;
  const effectiveCapture = Math.max(4, Math.round(baseCollection - focusPenalty));

  const nominalMiles = mode === 'bare' ? 5.5 : mode === 'parabolic' ? 12.0 : catadioptricEnabled ? 23.0 : 16.5;
  const fogFactor = Math.exp(-(fogDensity / 100) * 1.45);
  const focusFactor = 1 - Math.abs(focalOffsetMm) / 210;
  const estimatedRange = Math.max(1.2, +(nominalMiles * fogFactor * focusFactor).toFixed(1));

  return (
    <div className="instrument-grid">
      <div className="instrument-canvas-wrap">
        <div className="instrument-hud">
          <span>
            РЕЖИМ:{' '}
            {mode === 'fresnel'
              ? 'ЛИНЗА ФРЕНЕЛЯ (КПД 83%)'
              : mode === 'parabolic'
                ? 'РЕФЛЕКТОР (ДО 1823 Г.)'
                : 'ОТКРЫТАЯ ГОРЕЛКА'}
          </span>
          <span>Δf = {focalOffsetMm > 0 ? `+${focalOffsetMm}` : focalOffsetMm} ММ</span>
        </div>
        <canvas ref={canvasRef} className="instrument-canvas" />
      </div>

      <div className="instrument-controls">
        <div className="control-group">
          <div className="control-header">
            <span>Оптическая система</span>
          </div>
          <div className="segmented-row" role="group" aria-label="Выбор оптической системы">
            <button
              type="button"
              className={`segmented-btn ${mode === 'fresnel' ? 'active' : ''}`}
              onClick={() => setMode('fresnel')}
            >
              Френель
            </button>
            <button
              type="button"
              className={`segmented-btn ${mode === 'parabolic' ? 'active' : ''}`}
              onClick={() => setMode('parabolic')}
            >
              Зеркало
            </button>
            <button
              type="button"
              className={`segmented-btn ${mode === 'bare' ? 'active' : ''}`}
              onClick={() => setMode('bare')}
            >
              Лампа
            </button>
          </div>
        </div>

        <div className="control-group">
          <div className="control-header">
            <label htmlFor="focal-offset">Смещение горелки (Δf)</label>
            <span className="control-value">
              {focalOffsetMm > 0 ? `+${focalOffsetMm}` : focalOffsetMm} мм
            </span>
          </div>
          <input
            id="focal-offset"
            type="range"
            className="draft-slider"
            min={-80}
            max={80}
            step={2}
            value={focalOffsetMm}
            onChange={(e) => setFocalOffsetMm(Number(e.target.value))}
          />
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            При точном совпадении с фокусом F₀ лучи выходят параллельно горизонту.
          </span>
        </div>

        <div className="control-group">
          <div className="control-header">
            <label htmlFor="fog-density">Плотность морского тумана</label>
            <span className="control-value">{fogDensity}%</span>
          </div>
          <input
            id="fog-density"
            type="range"
            className="draft-slider"
            min={0}
            max={85}
            step={1}
            value={fogDensity}
            onChange={(e) => setFogDensity(Number(e.target.value))}
          />
        </div>

        {mode === 'fresnel' && (
          <div className="control-group">
            <label className="toggle-row">
              <span>Катадиоптрические призмы (верх/низ)</span>
              <input
                type="checkbox"
                checked={catadioptricEnabled}
                onChange={(e) => setCatadioptricEnabled(e.target.checked)}
              />
            </label>
            <label className="toggle-row">
              <span>Узлы преломления на оси</span>
              <input
                type="checkbox"
                checked={showAngles}
                onChange={(e) => setShowAngles(e.target.checked)}
              />
            </label>
          </div>
        )}

        <div className="optical-readout">
          <div>
            <div className="spec-label">Сбор потока</div>
            <div className="spec-value tabular">{effectiveCapture}%</div>
          </div>
          <div>
            <div className="spec-label">Оптич. дальность</div>
            <div className="spec-value tabular">{estimatedRange} миль</div>
          </div>
        </div>
      </div>
    </div>
  );
};
