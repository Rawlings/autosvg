// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'candy-bucket': 'holidays',
  'candy-corn': 'holidays',
  'vampire-fangs': 'holidays',
  mummy: 'holidays',
  'easter-egg': 'holidays',
  'easter-basket': 'holidays',
  'easter-bunny': 'holidays',
  shamrock: 'holidays',
  'leprechaun-hat': 'holidays',
  maypole: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'candy-bucket': () => [
    path('M5 9.5L19 9.5C20.5 15 18.5 21 15.5 21L8.5 21C5.5 21 3.5 15 5 9.5Z'),
    path('M6 9.5C6 1.5 18 1.5 18 9.5'),
    path('M8 14.5L9.5 12.5L11 14.5Z'),
    path('M13 14.5L14.5 12.5L16 14.5Z'),
    path('M8.5 16.5C10.5 18.5 13.5 18.5 15.5 16.5'),
  ],
  'candy-corn': () => [
    path(
      'M12 3C13.5 3 14.5 4 15.5 6L20 16.5C21.5 19.5 20 21 17.5 21L6.5 21C4 21 2.5 19.5 4 16.5L8.5 6C9.5 4 10.5 3 12 3Z',
    ),
    path('M7.88 7.5C10.5 9 13.5 9 16.12 7.5'),
    path('M4.88 14.5C9 16.5 15 16.5 19.12 14.5'),
  ],
  'vampire-fangs': () => [
    path('M3 9C6 5 10 4.5 12 6.5C14 4.5 18 5 21 9C19.5 16 16 19 12 19S4.5 16 3 9Z'),
    path('M3 9C7 11 17 11 21 9'),
    path('M7 10.2L8.5 15.5L10 10.5'),
    path('M14 10.5L15.5 15.5L17 10.2'),
  ],
  mummy: () => [
    path('M5 11C5 6 8 3 12 3S19 6 19 11C19 17 15.5 21 12 21S5 17 5 11Z'),
    path('M5.2 8.5L18.46 7.62'),
    path('M5.31 13.98L18.8 13'),
    path('M7.5 18.5L17.68 16.85'),
    path('M7.87 4.33L13 7.9'),
    dot(9, 11),
    dot(15, 10.5),
  ],
  'easter-egg': (p) => [
    path('M12 3C16 3 19 9.5 19 14C19 18.5 16 21 12 21S5 18.5 5 14C5 9.5 8 3 12 3Z'),
    pline(
      [
        [5.5, 10.5],
        [8.5, 8.5],
        [12, 11],
        [15.5, 8.5],
        [18.5, 10.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M5.2 15.5C7.5 13.5 9.5 13.5 12 15.5S16.5 17.5 18.8 15.5'),
  ],
  'easter-basket': () => [
    path('M4 13L20 13L18.5 19.5C18.3 20.5 17.5 21 16.5 21L7.5 21C6.5 21 5.7 20.5 5.5 19.5Z'),
    path('M5 13C5 0.5 19 0.5 19 13'),
    path('M7.5 13C7 9.5 8.5 7.5 10 7.5S13 9.5 12.5 13'),
    path('M12.5 13C12 10.5 13 9 14.5 9S17 10.5 16.5 13'),
    path('M8 17L16 17'),
  ],
  'easter-bunny': () => [
    path('M5 14L7 16L9.5 14L12 16L14.5 14L17 16L19 14C19 18.5 16 21 12 21S5 18.5 5 14Z'),
    path('M8.24 15C7.5 11 9 9 12 9S16.5 11 15.76 15'),
    path('M10 9.3C7.5 7 7 3 8.5 2.5S11 5 11.5 9'),
    path('M14 9.3C16.5 7 17 3 15.5 2.5S13 5 12.5 9'),
    dot(10.5, 12),
    dot(13.5, 12),
  ],
  shamrock: () => [
    path('M12 11C9 9 7.5 7.5 7.5 5.5C7.5 2.5 11 2 12 4.5C13 2 16.5 2.5 16.5 5.5C16.5 7.5 15 9 12 11Z'),
    path('M12 11C10 14 8.5 15.5 6.5 15.5C3.5 15.5 3 12 5.5 11C3 10 3.5 6.5 6.5 6.5C8.5 6.5 10 8 12 11Z'),
    path('M12 11C14 14 15.5 15.5 17.5 15.5C20.5 15.5 21 12 18.5 11C21 10 20.5 6.5 17.5 6.5C15.5 6.5 14 8 12 11Z'),
    path('M12 11C12 15 13 19 15 21'),
  ],
  'leprechaun-hat': (p) => [
    path('M7 17L6 5C9 3.5 15 3.5 18 5L17 17'),
    pline(
      [
        [3, 17],
        [21, 17],
        [21, 20],
        [3, 20],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6.6 12L9.5 12'),
    path('M14.5 12L17.4 12'),
    rect(9.5, 10, 5, 4, R(1, p, 2)),
  ],
  maypole: (p) => [
    path('M12 5.5L12 21'),
    round(12, 4, 1.5, p),
    path('M10.6 4.54C6 7 8 13 3 16'),
    path('M13.4 4.54C18 7 16 13 21 16'),
    path('M12 7C9 11 11 16 6.5 19'),
    path('M12 7C15 11 13 16 17.5 19'),
    path('M9 21L15 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'candy-bucket': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  'candy-corn': P(3, ['bounce'], lift(ALL, [12, 21], 1)),
  'vampire-fangs': P(4, ['press'], press([1, 2, 3], [12, 9], 1)),
  mummy: P(7, ['flicker'], flicker([5, 6], [12, 10.75])),
  'easter-egg': P(3, ['rattle'], swing(ALL, [12, 21], 8)),
  'easter-basket': P(5, ['swing'], swing(ALL, [12, 3.63], 6)),
  'easter-bunny': P(6, ['bounce'], lift([1, 2, 3, 4, 5], [12, 15], 1)),
  shamrock: P(4, ['sway'], swing(ALL, [12, 21], 8)),
  'leprechaun-hat': P(5, ['bounce'], lift(ALL, [12, 20], 1)),
  maypole: P(
    7,
    ['sway'],
    on([2, 3], [12, 4.54], wave(1, { n: 2, r: 4, t: 0, w: 0.8 })),
    on([4, 5], [12, 7], wave(1, { n: 2, r: -3, t: 0.2, w: 0.8 })),
  ),
}
