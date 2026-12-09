export type BeaconColor = 'white' | 'red';

export interface LightPhaseSegment {
  lit: boolean;
  durationSec: number;
  color?: BeaconColor;
}

export interface LighthouseSpec {
  id: string;
  index: string;
  name: string;
  region: string;
  coordinates: string;
  yearBuilt: string;
  architect: string;
  towerHeightM: number;
  focalPlaneM: number;
  rangeNm: number;
  lensOrder: string;
  characteristicCode: string;
  characteristicDesc: string;
  periodSec: number;
  pattern: LightPhaseSegment[];
  summary: string;
  engineeringNote: string;
  silhouette: 'aniva' | 'tolbukhin' | 'cordouan' | 'bellrock' | 'lajument' | 'hercules';
}

export interface FresnelOrder {
  order: string;
  focalLengthMm: number;
  lensHeightMm: number;
  dioptricRings: number;
  catadioptricRings: number;
  typicalRangeNm: string;
  usage: string;
}

export const FRESNEL_ORDERS: FresnelOrder[] = [
  {
    order: 'I порядок (Мегарадиальный)',
    focalLengthMm: 920,
    lensHeightMm: 2590,
    dioptricRings: 7,
    catadioptricRings: 26,
    typicalRangeNm: '20 – 26 миль',
    usage: 'Океанские мысы и главные подходные маяки'
  },
  {
    order: 'II порядок',
    focalLengthMm: 700,
    lensHeightMm: 2070,
    dioptricRings: 6,
    catadioptricRings: 20,
    typicalRangeNm: '16 – 22 мили',
    usage: 'Открытые проливы, острова и прибрежные башни'
  },
  {
    order: 'III порядок',
    focalLengthMm: 500,
    lensHeightMm: 1580,
    dioptricRings: 5,
    catadioptricRings: 16,
    typicalRangeNm: '14 – 18 миль',
    usage: 'Опасные рифы, крупные бухты и узкости'
  },
  {
    order: 'IV порядок',
    focalLengthMm: 250,
    lensHeightMm: 720,
    dioptricRings: 4,
    catadioptricRings: 9,
    typicalRangeNm: '10 – 14 миль',
    usage: 'Портовые входы, молы и внутренние моря'
  },
  {
    order: 'V порядок',
    focalLengthMm: 187.5,
    lensHeightMm: 540,
    dioptricRings: 3,
    catadioptricRings: 7,
    typicalRangeNm: '8 – 11 миль',
    usage: 'Фарватеры, устья рек и малые гавани'
  },
  {
    order: 'VI порядок',
    focalLengthMm: 150,
    lensHeightMm: 430,
    dioptricRings: 3,
    catadioptricRings: 5,
    typicalRangeNm: '5 – 8 миль',
    usage: 'Ограждение банок, пирсов и речных перекатов'
  }
];

export const LIGHTHOUSES: LighthouseSpec[] = [
  {
    id: 'aniva',
    index: '№ 01',
    name: 'Маяк Анива',
    region: 'Мыс Анива, о. Сахалин',
    coordinates: '46°01′09″ N · 143°24′51″ E',
    yearBuilt: '1939',
    architect: 'Синобу Миура',
    towerHeightM: 31,
    focalPlaneM: 40,
    rangeNm: 17.5,
    lensOrder: 'III порядок Френеля (ртутная ванна)',
    characteristicCode: 'Fl(2) W 12s',
    characteristicDesc: 'Два белых проблеска каждые 12 секунд',
    periodSec: 12,
    pattern: [
      { lit: true, durationSec: 0.6, color: 'white' },
      { lit: false, durationSec: 1.8 },
      { lit: true, durationSec: 0.6, color: 'white' },
      { lit: false, durationSec: 9.0 }
    ],
    summary:
      'Девятиэтажная железобетонная башня, встроенная непосредственно в скалу Сивучья на границе Охотского моря и залива Анива. Вся конструкция работает как единый волнорез с овальным основанием.',
    engineeringNote:
      'Оптический аппарат вращался в кольцевой ванне со ртутью: практически полное отсутствие трения позволяло гиревому часовому механизму весом 270 кг поворачивать многотонную линзу.',
    silhouette: 'aniva'
  },
  {
    id: 'tolbukhin',
    index: '№ 02',
    name: 'Маяк Толбухин',
    region: 'Финский залив, Котлинская коса',
    coordinates: '60°02′35″ N · 29°32′34″ E',
    yearBuilt: '1719 / 1810',
    architect: 'Пётр I · Леонтий Спафарьев',
    towerHeightM: 29,
    focalPlaneM: 29,
    rangeNm: 15,
    lensOrder: 'II порядок Френеля',
    characteristicCode: 'Fl W 4s',
    characteristicDesc: 'Один белый проблеск каждые 4 секунды',
    periodSec: 4,
    pattern: [
      { lit: true, durationSec: 0.9, color: 'white' },
      { lit: false, durationSec: 3.1 }
    ],
    summary:
      'Старейший маяк России, заложенный по личному чертежу Петра I в 1719 году и перестроенный в камне в 1810 году для защиты морских подходов к Кронштадту и Петербургу.',
    engineeringNote:
      'Цилиндрическая кирпичная башня опирается на искусственный каменный остров. В 1867 году старые рефлекторные лампы заменили на французский катодиоптрический аппарат системы Френеля.',
    silhouette: 'tolbukhin'
  },
  {
    id: 'cordouan',
    index: '№ 03',
    name: 'Кордуан',
    region: 'Устье Жиронды, Франция',
    coordinates: '45°35′11″ N · 01°10′24″ W',
    yearBuilt: '1611 / 1823',
    architect: 'Луи де Фуа · Огюстен Френель',
    towerHeightM: 67.5,
    focalPlaneM: 60,
    rangeNm: 22,
    lensOrder: 'I порядок Френеля (исторический дебют)',
    characteristicCode: 'Oc(2) W 12s',
    characteristicDesc: 'Группозатмевающий огонь (две паузы за 12 с)',
    periodSec: 12,
    pattern: [
      { lit: true, durationSec: 5.5, color: 'white' },
      { lit: false, durationSec: 1.5 },
      { lit: true, durationSec: 3.5, color: 'white' },
      { lit: false, durationSec: 1.5 }
    ],
    summary:
      'Единственный сохранившийся «королевский» морской маяк эпохи Ренессанса с часовней внутри. Именно здесь 25 июля 1823 года впервые в мире зажгли ступенчатую линзу Огюстена Френеля.',
    engineeringNote:
      'До Френеля параболические медные зеркала теряли более половины светового потока. Ступенчатые призмы собрали излучение в узкий горизонтальный луч, увеличив дальность вдвое.',
    silhouette: 'cordouan'
  },
  {
    id: 'bellrock',
    index: '№ 04',
    name: 'Белл-Рок',
    region: 'Северное море, Шотландия',
    coordinates: '56°26′03″ N · 02°23′14″ W',
    yearBuilt: '1811',
    architect: 'Роберт Стивенсон',
    towerHeightM: 35,
    focalPlaneM: 28,
    rangeNm: 18,
    lensOrder: 'I порядок Френеля (модерн. 1902)',
    characteristicCode: 'Fl W 5s',
    characteristicDesc: 'Короткая белая вспышка каждые 5 секунд',
    periodSec: 5,
    pattern: [
      { lit: true, durationSec: 0.45, color: 'white' },
      { lit: false, durationSec: 4.55 }
    ],
    summary:
      'Самый старый в мире действующий маяк, стоящий на рифе, который полностью уходит под воду во время каждого прилива. Строительство велось в считаные часы отлива с 1807 по 1810 год.',
    engineeringNote:
      'Нижние 9 метров башни выложены в форме «ласточкиного хвоста» из блоков красного песчаника и гранита, перевязанных дубовыми нагелями и превращённых в единый монолит.',
    silhouette: 'bellrock'
  },
  {
    id: 'lajument',
    index: '№ 05',
    name: 'Ла-Жюмьен',
    region: 'Море Ируаз, о. Уэссан',
    coordinates: '48°25′20″ N · 05°08′02″ W',
    yearBuilt: '1911',
    architect: 'Шарль Поте де Фрар',
    towerHeightM: 47,
    focalPlaneM: 36,
    rangeNm: 22,
    lensOrder: 'I порядок Френеля',
    characteristicCode: 'Fl(3) R 15s',
    characteristicDesc: 'Три красных проблеска каждые 15 секунд',
    periodSec: 15,
    pattern: [
      { lit: true, durationSec: 0.55, color: 'red' },
      { lit: false, durationSec: 1.95 },
      { lit: true, durationSec: 0.55, color: 'red' },
      { lit: false, durationSec: 1.95 },
      { lit: true, durationSec: 0.55, color: 'red' },
      { lit: false, durationSec: 9.45 }
    ],
    summary:
      'Восьмиугольный каменный монолит на крошечной скале в 300 метрах от бретонского острова Уэссан — одном из самых штормовых проливов Европы, где волны перехлёстывают фонарь.',
    engineeringNote:
      'После катастрофических штормов 1911 года фундамент прошили 14-метровыми стальными анкерами, стянувшими башню со скальным основанием под высоким натяжением.',
    silhouette: 'lajument'
  },
  {
    id: 'hercules',
    index: '№ 06',
    name: 'Башня Геркулеса',
    region: 'Ла-Корунья, Галисия',
    coordinates: '43°23′09″ N · 08°24′23″ W',
    yearBuilt: 'I–II в. / 1791',
    architect: 'Гай Севий Луп · Эустакио Джанини',
    towerHeightM: 55,
    focalPlaneM: 106,
    rangeNm: 23,
    lensOrder: 'II порядок Френеля',
    characteristicCode: 'Fl(4) W 20s',
    characteristicDesc: 'Четыре белых проблеска каждые 20 секунд',
    periodSec: 20,
    pattern: [
      { lit: true, durationSec: 0.45, color: 'white' },
      { lit: false, durationSec: 2.55 },
      { lit: true, durationSec: 0.45, color: 'white' },
      { lit: false, durationSec: 2.55 },
      { lit: true, durationSec: 0.45, color: 'white' },
      { lit: false, durationSec: 2.55 },
      { lit: true, durationSec: 0.45, color: 'white' },
      { lit: false, durationSec: 10.55 }
    ],
    summary:
      'Единственный сохранившийся античный римский маяк, несущий службу почти две тысячи лет. В XVIII веке древнеримское ядро одели в неоклассический гранитный футляр и надстроили фонарь.',
    engineeringNote:
      'Благодаря скалистому мысу высотой более полусотни метров фокальная плоскость достигает 106 метров над уровнем океана — луч виден задолго до подхода к заливу.',
    silhouette: 'hercules'
  }
];

export function evaluateBeaconAtTime(
  pattern: LightPhaseSegment[],
  periodSec: number,
  elapsedSec: number
): { lit: boolean; color: BeaconColor; phaseProgress: number } {
  const t = ((elapsedSec % periodSec) + periodSec) % periodSec;
  let cursor = 0;
  for (const seg of pattern) {
    if (t >= cursor && t < cursor + seg.durationSec) {
      return {
        lit: seg.lit,
        color: seg.color ?? 'white',
        phaseProgress: t / periodSec
      };
    }
    cursor += seg.durationSec;
  }
  return { lit: false, color: 'white', phaseProgress: t / periodSec };
}
