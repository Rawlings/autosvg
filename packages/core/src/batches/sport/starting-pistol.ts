// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'starting-pistol': 'sport',
  'pommel-horse': 'sport',
  'gymnastic-rings': 'sport',
  'parallel-bars': 'sport',
  'uneven-bars': 'sport',
  'vaulting-horse': 'sport',
  springboard: 'sport',
  trampoline: 'sport',
  'gym-ribbon': 'sport',
  'gym-hoop': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'starting-pistol': () => [
    path('M3 8L15.5 8L15.5 12L11 12C11 14 10 14.5 8.5 14.5L7.5 20L3.5 20L5 12L3 10.5Z'),
    path('M18 10L21.5 10'),
    path('M17.5 6.5L20 4'),
    path('M17.5 13.5L20 16'),
  ],
  'pommel-horse': (p) => [
    rect(2.5, 7.5, 19, 5.5, R(2.5, p, 2.75)),
    path('M6.5 7.5L6.5 6C6.5 3.5 10.5 3.5 10.5 6L10.5 7.5'),
    path('M13.5 7.5L13.5 6C13.5 3.5 17.5 3.5 17.5 6L17.5 7.5'),
    path('M8 13L6 19.5'),
    path('M16 13L18 19.5'),
  ],
  'gymnastic-rings': (p) => [
    path('M3 3L21 3'),
    path('M7 3L7 12.5'),
    path('M17 3L17 12.5'),
    round(7, 16.5, 4, p),
    round(17, 16.5, 4, p),
  ],
  'parallel-bars': () => [
    path('M2.5 9.5L14 3.5'),
    path('M10 16.5L21.5 10.5'),
    path('M4 8.7L4 17.5'),
    path('M12.5 4.3L12.5 10.5'),
    path('M11.5 15.7L11.5 21'),
    path('M20 11.3L20 18.5'),
  ],
  'uneven-bars': () => [
    path('M2.5 7L13 3'),
    path('M11.5 16L21.5 12'),
    path('M4 6.4L4 21.5'),
    path('M11.5 3.6L11.5 21.5'),
    path('M14.5 14.7L14.5 21.5'),
    path('M20 12.6L20 21.5'),
  ],
  'vaulting-horse': (p) => [
    path('M2.5 6.5C5.5 3 18.5 3 21.5 6.5L19 11L5 11Z'),
    path('M9.5 11L8.5 17.5'),
    path('M14.5 11L15.5 17.5'),
    rect(5, 17.5, 14, 3, R(1, p, 1.5)),
  ],
  springboard: (p) => [
    path('M2.5 17.5C8 17.5 12 8 21.5 7'),
    path('M2.5 17.5L21.5 17.5'),
    pline(
      [
        [17.57, 7.97],
        [19.5, 10],
        [15.5, 12.5],
        [19.5, 15],
        [17.5, 17.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  trampoline: (p) => [
    path('M12 11.5C17.2 11.5 21.5 12.8 21.5 14.5S17.2 17.5 12 17.5S2.5 16.2 2.5 14.5S6.8 11.5 12 11.5Z'),
    path('M4.5 16.37L4.5 21'),
    path('M19.5 16.37L19.5 21'),
    path('M12 17.5L12 21'),
    round(12, 5.5, 2.5, p),
  ],
  'gym-ribbon': () => [
    path('M3 21L8.5 14'),
    path('M8.5 14C6 7 9 3 12 4S14 10 12 12.5S13 18.5 16 16S15 7.5 17 5S21.5 3.5 21.5 6'),
  ],
  'gym-hoop': (p) => [
    round(12, 4.5, 2, p),
    path('M12 8.5L12 16'),
    pline(
      [
        [8.5, 21.5],
        [12, 16],
        [15.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 10C17.2 10 21.5 11.3 21.5 13S17.2 16 12 16S2.5 14.7 2.5 13S6.8 10 12 10Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'starting-pistol': P(4, ['fire'], press(0, [9.25, 14], 1), pop([1, 2, 3], [17.5, 10], 0.25)),
  'pommel-horse': P(5, ['swing'], swing([0, 1, 2], [12, 8.56], 5)),
  'gymnastic-rings': P(
    5,
    ['sway'],
    swing([1, 3], [7, 3], 7),
    on([2, 4], [17, 3], pulse(1, { t: 0.25, w: 0.75, r: -7 })),
  ),
  'parallel-bars': P(6, ['shake'], press([0, 2, 3], [8.25, 10.5], 0.8), press([1, 4, 5], [15.75, 15.75], 0.8)),
  'uneven-bars': P(6, ['flex'], press(0, [7.75, 5], 0.8), press(1, [16.5, 14], 0.8)),
  'vaulting-horse': P(4, ['vault'], press(0, [12, 7.44], 1.2), press([1, 2], [12, 17.5], 0.5)),
  springboard: P(3, ['bounce'], press(0, [2.5, 17.5], 1), press(2, [17.61, 17.5], 0.8)),
  trampoline: P(5, ['jump'], lift(4, [12, 5.5], 1), press(0, [12, 14.5], 0.8)),
  'gym-ribbon': P(2, ['twirl'], swing(0, [3, 21], 8), on(1, [8.5, 14], wave(1, { n: 2, r: 5 }))),
  'gym-hoop': P(4, ['spin'], on(3, [12, 13], pulse(1, { t: 0, w: 0.5, r: 6 }), pulse(1, { t: 0.5, w: 0.5, r: -6 }))),
}
