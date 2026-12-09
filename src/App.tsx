import { useEffect, useState } from 'react';
import { FRESNEL_ORDERS } from './data/lighthouses';
import { HeroOpticsPlate } from './components/HeroOpticsPlate';
import { OpticalBench } from './components/OpticalBench';
import { SignalChronometer } from './components/SignalChronometer';
import { LighthouseDossier } from './components/LighthouseDossier';
import { HorizonCalculator } from './components/HorizonCalculator';

export function App() {
  const [theme, setTheme] = useState<'day' | 'night'>('day');
  const [selectedLighthouseId, setSelectedLighthouseId] = useState<string>('aniva');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleJumpToLighthouse = (id: string) => {
    setSelectedLighthouseId(id);
    const el = document.getElementById('archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="chart-header">
        <div className="shell chart-header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-title">ФРЕНЕЛЬ</span>
            <span className="brand-meta">ОПТИЧЕСКИЙ АТЛАС · 1822—2026</span>
          </a>

          <nav className="nav-links" aria-label="Разделы атласа">
            <a href="#optics">Оптический стенд</a>
            <a href="#signals">Хронометр огней</a>
            <a href="#archive">Архив маяков</a>
            <a href="#horizon">Горизонт</a>
            <a href="#orders">Порядки линз</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'day' ? 'night' : 'day'))}
            aria-label="Переключить режим дневной карты и ночной вахты"
          >
            <span className="theme-dot" />
            <span>{theme === 'day' ? 'Ночная вахта' : 'Дневная карта'}</span>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Spread */}
        <section className="hero-plate">
          <div className="shell">
            <div className="hero-top-strip">
              <span>ГИДРОГРАФИЧЕСКОЕ ИЗДАНИЕ · ЛИСТ № 01</span>
              <span>ДИОПТРИКА · КАТАДИОПТРИКА · ХАРАКТЕРИСТИКИ МАМС</span>
              <span>МАСШТАБ ПРОЕКЦИИ 1 : 25</span>
            </div>

            <div className="hero-grid">
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h1 className="hero-h1">
                    Архитектура <em>преломлённого</em> света
                  </h1>
                  <p className="hero-sub">
                    В 1822 году французский физик Огюстен Френель заменил массивное сплошное стекло
                    ступенчатым венцом из концентрических призм. С тех пор каждая башня на краю
                    континента — это точный оптический прибор, разговаривающий с морем языком
                    секундных пауз.
                  </p>
                  <div className="hero-actions">
                    <a href="#optics" className="btn-primary">
                      Открыть оптический стенд →
                    </a>
                    <a href="#signals" className="btn-secondary">
                      Хронометр огней
                    </a>
                  </div>
                </div>

                <div className="hero-specs">
                  <div className="hero-spec-cell">
                    <div className="spec-label">Первый запуск</div>
                    <div className="spec-value">1823 · Кордуан</div>
                  </div>
                  <div className="hero-spec-cell">
                    <div className="spec-label">КПД сбора лучей</div>
                    <div className="spec-value tabular">до 83%</div>
                  </div>
                  <div className="hero-spec-cell">
                    <div className="spec-label">Фокус I порядка</div>
                    <div className="spec-value tabular">920 мм</div>
                  </div>
                </div>
              </div>

              <HeroOpticsPlate />
            </div>
          </div>
        </section>

        {/* Section 01: Interactive Optical Bench */}
        <section id="optics" className="plate-section">
          <div className="shell">
            <div className="section-header">
              <div className="section-index">РАЗДЕЛ 01 · ОПТИКА</div>
              <div>
                <h2 className="section-title">
                  Лаборатория <em>ступенчатой</em> линзы
                </h2>
                <p className="section-lead">
                  Сравните открытую горелку, параболический рефлектор начала XIX века и
                  катадиоптрическую систему Френеля. Сместите горелку относительно фокальной точки
                  F₀ или сгустите морской туман, чтобы увидеть, как меняется расходимость луча и
                  дальность видимости.
                </p>
              </div>
            </div>

            <OpticalBench />
          </div>
        </section>

        {/* Section 02: Signal Chronometer */}
        <section id="signals" className="plate-section">
          <div className="shell">
            <div className="section-header">
              <div className="section-index">РАЗДЕЛ 02 · СИГНАЛЫ</div>
              <div>
                <h2 className="section-title">
                  Синхронный <em>хронометр</em> морских огней
                </h2>
                <p className="section-lead">
                  У каждого маяка — собственный ритмический паспорт, исключающий путаницу при
                  опознании берега ночью. Ниже в реальном времени воспроизведены подлинные
                  характеристики шести маяков по системе МАМС (IALA). Нажмите на название, чтобы
                  открыть чертёж башни.
                </p>
              </div>
            </div>

            <SignalChronometer onSelectLighthouse={handleJumpToLighthouse} />
          </div>
        </section>

        {/* Section 03: Architectural Dossier */}
        <section id="archive" className="plate-section">
          <div className="shell">
            <div className="section-header">
              <div className="section-index">РАЗДЕЛ 03 · АРХИВ</div>
              <div>
                <h2 className="section-title">
                  Шесть башен <em>против прибоя</em>
                </h2>
                <p className="section-lead">
                  От античного гранитного ядра в Ла-Корунье до железобетонного скального монолита на
                  мысе Анива. Форма каждого маяка продиктована гидродинамикой удара волны и
                  необходимостью поднять фокус оптики над горизонтом.
                </p>
              </div>
            </div>

            <LighthouseDossier
              selectedId={selectedLighthouseId}
              onSelect={setSelectedLighthouseId}
            />
          </div>
        </section>

        {/* Section 04: Horizon Curvature Calculator */}
        <section id="horizon" className="plate-section">
          <div className="shell">
            <div className="section-header">
              <div className="section-index">РАЗДЕЛ 04 · ГЕОДЕЗИЯ</div>
              <div>
                <h2 className="section-title">
                  Кривизна Земли и <em>дальность</em> горизонта
                </h2>
                <p className="section-lead">
                  Даже мощнейшая ксеноновая дуга не будет видна дальше геометрического горизонта,
                  скорректированного на стандартную атмосферную рефракцию. Выберите маяк или
                  задайте высоту мостика наблюдателя, чтобы рассчитать момент первого появления
                  огня.
                </p>
              </div>
            </div>

            <HorizonCalculator />
          </div>
        </section>

        {/* Section 05: Orders Reference Table */}
        <section id="orders" className="plate-section" style={{ borderBottom: 'none' }}>
          <div className="shell">
            <div className="section-header">
              <div className="section-index">РАЗДЕЛ 05 · КАТАЛОГ</div>
              <div>
                <h2 className="section-title">
                  Классификация <em>порядков</em> линз Френеля
                </h2>
                <p className="section-lead">
                  В XIX веке Французская комиссия по маякам разделила все оптические аппараты на
                  шесть порядков по фокусному расстоянию — от гигантских океанских сборок высотой в
                  два с половиной метра до компактных портовых фонарей.
                </p>
              </div>
            </div>

            <div className="orders-table-wrap">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Порядок</th>
                    <th>Фокусное расстояние</th>
                    <th>Высота сборки</th>
                    <th>Диоптрич. / Катадиоптрич. кольца</th>
                    <th>Номинал. дальность</th>
                    <th>Назначение</th>
                  </tr>
                </thead>
                <tbody>
                  {FRESNEL_ORDERS.map((row) => (
                    <tr key={row.order}>
                      <td style={{ fontWeight: 600 }}>{row.order}</td>
                      <td className="font-mono">{row.focalLengthMm} мм</td>
                      <td className="font-mono">{row.lensHeightMm} мм</td>
                      <td className="font-mono">
                        {row.dioptricRings} / {row.catadioptricRings}
                      </td>
                      <td className="font-mono" style={{ color: 'var(--signal)' }}>
                        {row.typicalRangeNm}
                      </td>
                      <td style={{ color: 'var(--ink-muted)' }}>{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer className="atlas-footer">
        <div className="shell footer-grid">
          <div>
            <strong className="font-serif" style={{ fontSize: '1.15rem', color: 'var(--ink)' }}>
              ФРЕНЕЛЬ · Оптический атлас маяков
            </strong>
            <div style={{ marginTop: '4px' }}>
              Архивные координаты, расчётные характеристики МАМС и геодезические формулы носят
              справочно-просветительский характер.
            </div>
          </div>
          <div className="font-mono" style={{ fontSize: '0.74rem' }}>
            2026 · КОЛЛЕКЦИЯ «МОРСКАЯ ОПТИКА»
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
