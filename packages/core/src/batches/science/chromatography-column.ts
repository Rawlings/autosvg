// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chromatography-column': 'science',
  'mass-spectrometer': 'science',
  'vacuum-tube-blood': 'science',
  'culture-bottle': 'science',
  hemocytometer: 'science',
  'staining-jar': 'science',
  'dissection-pan': 'science',
  'orbital-shaker': 'science',
  'dry-block-heater': 'science',
  'liquid-handler': 'science',
}

export const recipes: Record<string, Recipe> = {
  'chromatography-column': () => [
    path('M7 2.5L17 2.5'),
    path('M8.5 2.5V14L12 17.5L15.5 14V2.5'),
    path('M8.5 7L15.5 7'),
    path('M8.5 11L15.5 11'),
    path('M12 17.5L12 21.5'),
    path('M9 19.5L15 19.5'),
  ],
  'mass-spectrometer': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    path('M5.5 16L18.5 16'),
    path('M8 16L8 12'),
    path('M11 16L11 7.5'),
    path('M14 16L14 13.5'),
    path('M17 16L17 10.5'),
  ],
  'vacuum-tube-blood': (p) => [
    rect(4.5, 2.5, 9, 4.5, R(1.5, p, 2.25)),
    path('M6 7V18.5a3 3 0 0 0 6 0V7'),
    path('M6 13.5L12 13.5'),
    path('M18 12.5c1.6 2 2.5 3.4 2.5 4.7a2.5 2.5 0 0 1-5 0c0-1.3.9-2.7 2.5-4.7z'),
  ],
  'culture-bottle': () => [
    path(
      'M3 10.5C3 9.7 3.7 9 4.5 9H12.5L15.5 6L19.5 10L17 12.5V17.5C17 18.3 16.3 19 15.5 19H4.5C3.7 19 3 18.3 3 17.5z',
    ),
    path('M15 4.5L21 10.5'),
    path('M3 15L17 15'),
  ],
  hemocytometer: (p) => [
    rect(2.5, 5.5, 19, 13, R(2, p, 6.5)),
    rect(8.5, 8.5, 7, 7, 0),
    path('M12 8.5L12 15.5'),
    path('M8.5 12L15.5 12'),
    path('M5.5 5.5L5.5 18.5'),
    path('M18.5 5.5L18.5 18.5'),
  ],
  'staining-jar': (p) => [
    path('M4.5 10V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V10'),
    path('M3 10L21 10'),
    rect(8, 3, 3, 14.5, R(1, p, 1.5)),
    rect(13, 3, 3, 14.5, R(1, p, 1.5)),
    path('M8 6.5L11 6.5'),
    path('M13 6.5L16 6.5'),
  ],
  'dissection-pan': (p) => [
    poly(
      [
        [5, 10],
        [19, 10],
        [21.5, 17],
        [2.5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 17v1.5a1.5 1.5 0 0 0 1.5 1.5h16a1.5 1.5 0 0 0 1.5-1.5V17'),
    path('M9 14L13.5 10'),
    poly(
      [
        [13.5, 9],
        [16.5, 3.5],
        [18.5, 4],
        [18, 6.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 13L7 7'),
    path('M5.5 7L8.5 7'),
  ],
  'orbital-shaker': (p) => [
    pline(
      [
        [10.5, 3.5],
        [10.5, 7],
        [7.5, 13],
        [16.5, 13],
        [13.5, 7],
        [13.5, 3.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M10.5 3.5L13.5 3.5'),
    path('M4 13L20 13'),
    rect(3.5, 16, 17, 5, R(1.5, p, 2.5)),
    path('M12 13L12 16'),
    path('M5.5 5.5C4 7 4 9 5.5 10.5'),
    path('M18.5 5.5C20 7 20 9 18.5 10.5'),
  ],
  'dry-block-heater': (p) => [
    rect(3, 11, 18, 10, R(2, p, 5)),
    path('M7 4V11 M10 4V11'),
    path('M7 4L10 4'),
    path('M14 4V11 M17 4V11'),
    path('M14 4L17 4'),
    rect(6, 14.5, 7, 3, R(1, p, 1.5)),
    round(17, 16, 2, p),
  ],
  'liquid-handler': (p) => [
    pline(
      [
        [3, 21],
        [3, 3],
        [21, 3],
        [21, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(7, 6, 10, 4.5, R(1, p, 2.25)),
    path('M9 10.5L9 14.5'),
    path('M12 10.5L12 14.5'),
    path('M15 10.5L15 14.5'),
    rect(6.5, 17.5, 11, 3.5, R(1, p, 1.75)),
    path('M12 3L12 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chromatography-column': P(6, ['drip'], press([2, 3], [12, 9], 1)),
  'mass-spectrometer': P(
    6,
    ['scan'],
    on(2, [8, 16], pulse(1, { t: 0, w: 0.6, s: 0.15 })),
    on(3, [11, 16], pulse(1, { t: 0.15, w: 0.6, s: 0.15 })),
    on(4, [14, 16], pulse(1, { t: 0.3, w: 0.6, s: 0.2 })),
    on(5, [17, 16], pulse(1, { t: 0.4, w: 0.6, s: 0.15 })),
  ),
  'vacuum-tube-blood': P(4, ['fill'], press(3, [18, 12.5], 1.5), lift(0, [9, 4.75], 0.8)),
  'culture-bottle': P(3, ['slosh'], swing(ALL, [12, 11.75], 6)),
  hemocytometer: P(6, ['focus'], pop([1, 2, 3], [12, 12], 0.1)),
  'staining-jar': P(6, ['dip'], lift([2, 4], [9.5, 10.25], 1.2), lift([3, 5], [14.5, 10.25], 0.8)),
  'dissection-pan': P(6, ['cut'], rattle([2, 3], [13.66, 8.83], 1), press([4, 5], [7, 13], 0.8)),
  'orbital-shaker': P(7, ['shake'], rattle([0, 1], [12, 13], 1)),
  'dry-block-heater': P(7, ['heat'], press([1, 2], [8.5, 11], 0.8), press([3, 4], [15.5, 11], 1.2)),
  'liquid-handler': P(7, ['dispense'], press([1, 2, 3, 4], [12, 6], 1.2)),
}
