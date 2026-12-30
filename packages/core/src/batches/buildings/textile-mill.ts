// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'textile-mill': 'buildings',
  'paper-mill': 'buildings',
  'print-shop': 'buildings',
  'auto-repair-garage': 'buildings',
  'welding-shop': 'buildings',
  'lumber-yard': 'buildings',
  'scrap-yard': 'buildings',
  'distribution-center': 'buildings',
  'cold-storage-building': 'buildings',
  'pump-house': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'textile-mill': (p) => [
    poly(
      [
        [2.5, 21.5],
        [2.5, 7.5],
        [6, 10.5],
        [6, 7.5],
        [9.5, 10.5],
        [9.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(12, 3.5, 9.5, 3, R(1, p, 1.5)),
    rect(12, 18.5, 9.5, 3, R(1, p, 1.5)),
    path('M13.5 6.5L13.5 18.5M20 6.5L20 18.5M13.5 11.5L20 9M13.5 15.5L20 13M15 18.5L20 16.5'),
    path('M5 17.5L7 17.5'),
  ],
  'paper-mill': (p) => [
    poly(
      [
        [2.5, 21.5],
        [2.5, 3],
        [5, 3],
        [5, 11],
        [8.5, 9],
        [8.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(16.5, 15.5, 5.5, p),
    dot(16.5, 15.5),
    path('M8.5 10L16.5 10'),
    path('M2.65 21.5L21.5 21.5'),
  ],
  'print-shop': (p) => [
    path('M3 6L5 2.5L19 2.5L21 6C21 8.7 15 8.7 15 6C15 8.7 9 8.7 9 6C9 8.7 3 8.7 3 6Z'),
    rect(4.5, 13, 15, 5.5, R(1.5, p, 2.75)),
    pline(
      [
        [8, 13],
        [8, 10.5],
        [16, 10.5],
        [16, 13],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [8, 16],
        [8, 21.5],
        [16, 21.5],
        [16, 16],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'auto-repair-garage': (p) => [
    pline(
      [
        [3, 21],
        [3, 8.5],
        [12, 3],
        [21, 8.5],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M7.5 12.5L9 9.5L15 9.5L16.5 12.5'),
    rect(6.5, 12.5, 11, 4, R(1.5, p, 2)),
    dot(9.5, 14.5),
    dot(14.5, 14.5),
    path('M7 19L17 19M12 19L12 21.5'),
  ],
  'welding-shop': (p) => [
    pline(
      [
        [2.5, 8.5],
        [12, 2.5],
        [21.5, 8.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.5 15L5.5 13.5C5.5 10 8.5 8.5 12 8.5S18.5 10 18.5 13.5L18.5 15L15 21.5L9 21.5Z'),
    rect(8.5, 12.5, 7, 3, R(0.5, p, 1.5)),
  ],
  'lumber-yard': (p) => [
    pline(
      [
        [2.5, 9],
        [12, 3],
        [21.5, 9],
      ],
      [0, 1, 0],
      p,
    ),
    round(7.5, 18, 3.5, p),
    round(16.5, 18, 3.5, p),
    round(12, 11.5, 3.5, p),
    dot(7.5, 18),
    dot(16.5, 18),
  ],
  'scrap-yard': (p) => [
    pline(
      [
        [3, 21.5],
        [3, 3],
        [14, 3],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 7.5L7.5 3'),
    path('M14 3L14 7'),
    rect(9.5, 7, 9, 3, R(1, p, 1.5)),
    pline(
      [
        [11, 10],
        [11, 13],
        [17, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
    poly(
      [
        [6.5, 21.5],
        [9, 17.5],
        [12, 19],
        [14.5, 17],
        [17, 19],
        [19.5, 17.5],
        [21.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'distribution-center': (p) => [
    pline(
      [
        [2.5, 21],
        [2.5, 8],
        [12, 3.5],
        [21.5, 8],
        [21.5, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(5.5, 13, 3, 8, R(0.5, p, 1.5)),
    rect(10.5, 13, 3, 8, R(0.5, p, 1.5)),
    rect(15.5, 13, 3, 8, R(0.5, p, 1.5)),
    path('M8 9.5L16 9.5'),
    path('M2.5 21L21.5 21'),
  ],
  'cold-storage-building': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M12 8.5L12 17.5M8 10.8L16 15.2M16 10.8L8 15.2'),
    path('M3 21L21 21'),
  ],
  'pump-house': (p) => [
    pline(
      [
        [2.5, 20.5],
        [2.5, 8],
        [6.75, 4],
        [11, 8],
        [11, 20.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    round(17.5, 7, 3.5, p),
    path('M17.5 3.5L17.5 10.5M14 7L21 7M17.5 10.5L17.5 14.5'),
    path('M11 14.5L21.5 14.5M11 18L21.5 18'),
    path('M21.5 14.5L21.5 18'),
    rect(5, 14, 3.5, 6.5, R(0.5, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'textile-mill': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'paper-mill': P(
    5,
    ['spin'],
    on([1, 2], [16.5, 15.5], wave(1, { n: 1, r: 30 })),
    on(3, [12.5, 10], pulse(1, { t: 0.2, w: 0.7, y: -0.6 })),
  ),
  'print-shop': P(4, ['press'], press([2, 3], [12, 21.5], 0.8), lift(0, [12, 2.5], 0.8)),
  'auto-repair-garage': P(6, ['lift'], lift([1, 2, 3, 4, 5], [12, 21.5], 1.2)),
  'welding-shop': P(3, ['bounce'], press([1, 2], [12, 8.5], 1)),
  'lumber-yard': P(6, ['rattle'], rattle(3, [12, 11.5], 0.9)),
  'scrap-yard': P(6, ['swing'], swing([2, 3, 4], [14, 3], 8)),
  'distribution-center': P(6, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: -1 })),
  'cold-storage-building': P(
    3,
    ['spin'],
    on(1, [12, 13], wave(1, { n: 1, r: 30 })),
    on(0, [12, 21], pulse(1, { t: 0.2, w: 0.7, y: -0.5 })),
  ),
  'pump-house': P(6, ['spin'], on([1, 2], [17.5, 7], wave(1, { n: 1, r: 30 }))),
}
