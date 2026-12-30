// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'posture-figure': 'medical',
  'heel-spur': 'medical',
  'flat-foot': 'medical',
  'ingrown-toenail': 'medical',
  'toenail-drill': 'medical',
  'metatarsal-pad': 'medical',
  'heel-cup': 'medical',
  'arch-support': 'medical',
  'shoe-insert-scan': 'medical',
  'reflex-foot-map': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'posture-figure': (p) => [
    round(9.5, 5, 3, p),
    path(
      'M9.5 9.5C12 9.5 14 11.5 13.5 14C13.2 15.5 12 16 12 17.5L12 21.5L8 21.5L8 17.5C8 15.5 9 15 8.5 13.5S7.5 9.5 9.5 9.5Z',
    ),
    path('M18.5 3L18.5 6.5'),
    path('M18.5 10.5L18.5 13.5'),
    path('M18.5 17.5L18.5 21'),
  ],
  'heel-spur': () => [
    path(
      'M9 2.5L9 8C9 10 3.5 13 3.5 17C3.5 19.5 5 20.5 7.5 20.5L19.5 20.5C22 20.5 22 17 19.5 16.5C16 15.5 13.5 13.5 13.5 9.5L13.5 2.5',
    ),
    path('M6 14C8 12.5 10.5 13.5 10.5 15.5L15 18L9 17.5C6.5 18.5 4.5 16.5 6 14Z'),
  ],
  'flat-foot': () => [
    path(
      'M7 3L7 10C7 12 3.5 13.5 3.5 16.5C3.5 17.7 4.5 18 5.5 18L19.5 18C21.5 18 21.5 15 19.5 14.5C16 13.5 12.5 11.5 12.5 8L12.5 3',
    ),
    path('M2.5 21.5L21.5 21.5'),
    path('M10 8.5L10 14.75M7.5 12.5L10 15L12.5 12.5'),
  ],
  'ingrown-toenail': () => [
    path('M4 21.5L4 9C4 5.5 6.5 3 10 3S16 5.5 16 9L16 21.5'),
    path('M7 9.5C7 5.5 13 5.5 13 9.5L13 14C11 14.8 9 14.8 7 14Z'),
    path('M17.5 9L19.5 7.5'),
    path('M17.8 12.5L20.2 12.5'),
  ],
  'toenail-drill': (p) => [
    poly(
      [
        [10.79, 6.76],
        [15.74, 11.71],
        [8.67, 18.78],
        [3.72, 13.83],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    poly(
      [
        [11.85, 7.82],
        [14.68, 6.4],
        [16.1, 7.82],
        [14.68, 10.65],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M14.68 6.4C15.74 3.93 17.86 3.22 18.57 3.93S18.57 6.76 16.1 7.82Z'),
    path('M6.19 11.36L11.14 16.3'),
    path('M6.19 16.3C3.3 19.2 4.3 21.2 7.3 20.5S11.3 19 13.8 20S18.3 20.5 19.8 19.5'),
  ],
  'metatarsal-pad': () => [
    path('M6.5 6C8 2 16 2 17.5 6S16 12.5 16 16S14.5 21 12 21S8 19.5 8 16S5 10 6.5 6Z'),
    path('M12 6.5C14 6.5 15.5 7.7 15.5 9.5S13.5 13.5 12 14.5C10.5 13.5 8.5 11.3 8.5 9.5S10 6.5 12 6.5Z'),
  ],
  'heel-cup': () => [
    path('M9 2.5L9 7.5C9 9.5 6.5 10.5 6.5 13.5S9 17.5 12 17.5S17.5 16.5 17.5 13.5S15 9.5 15 7.5L15 2.5'),
    path('M2.5 12.5C2.5 18 6.5 21.5 12 21.5S21.5 18 21.5 12.5'),
  ],
  'arch-support': () => [
    path('M3 15C5.5 16.5 7 15.5 8.5 13.5C10.5 10.7 13.5 10.7 15.5 13C17 15 18.5 16.5 21 17L21 20L3 20Z'),
    path('M12 9L12 3'),
    path('M9 6L12 3L15 6'),
  ],
  'shoe-insert-scan': (p) => [
    path('M11.5 5C14.5 5 16.5 7.5 16 10.5S14.5 13.5 14.5 15.5S14 19 12 19S9 17.5 9 15S8 11.5 8 9.5S8.5 5 11.5 5Z'),
    pline(
      [
        [3, 7],
        [3, 3],
        [7, 3],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17, 3],
        [21, 3],
        [21, 7],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [21, 17],
        [21, 21],
        [17, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [7, 21],
        [3, 21],
        [3, 17],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5 11L19 11'),
  ],
  'reflex-foot-map': (p) => [
    path('M6 10C7.5 7.5 16.5 7.5 18 10C19.5 12 18 14.5 17.5 16S17 21.5 12.5 21.5S8 18.5 8 16.5S5 12.5 6 10Z'),
    path('M6 12L18.65 12'),
    path('M8 16.5L17.37 16.5'),
    round(7, 5, 2, p),
    dot(12, 3.5),
    dot(15.5, 4),
    dot(18.5, 6),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'posture-figure': P(5, ['sway'], swing([0, 1], [10.04, 21.5], 4)),
  'heel-spur': P(2, ['throb'], pop(1, [5.48, 15.64], 0.14)),
  'flat-foot': P(3, ['press'], press(2, [10, 11.75], 1)),
  'ingrown-toenail': P(4, ['throb'], pop([2, 3], [17.5, 10], 0.2)),
  'toenail-drill': P(5, ['buzz'], rattle([0, 1, 2, 3], [11.79, 10.71], 1)),
  'metatarsal-pad': P(2, ['press'], pop(1, [12, 10.5], 0.12)),
  'heel-cup': P(2, ['settle'], press(0, [12, 17.5], 1)),
  'arch-support': P(3, ['lift'], lift([1, 2], [12, 6], 1.5)),
  'shoe-insert-scan': P(6, ['scan'], rattle(5, [12, 11], 3)),
  'reflex-foot-map': P(7, ['tap'], ...stagger([3, 4, 5, 6], { x: 0, y: -1 })),
}
