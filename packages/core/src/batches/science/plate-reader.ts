// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pop, press, pulse, stagger } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'plate-reader': 'science',
  'plate-washer': 'science',
  'electrophoresis-power-supply': 'science',
  'uv-transilluminator': 'science',
  'fluorescence-microscope': 'science',
  'electron-microscope': 'science',
  'stereo-microscope': 'science',
  'cell-counter': 'science',
}

export const recipes: Record<string, Recipe> = {
  'plate-reader': (p) => [
    rect(3, 3.5, 18, 10.5, R(2.5, p, 5.25)),
    rect(6, 6.5, 7.5, 4.5, R(1, p, 2.25)),
    dot(17.5, 8.5),
    rect(5, 17, 14, 4, R(1, p, 2)),
    dot(8.5, 19),
    dot(12, 19),
    dot(15.5, 19),
    path('M7 14V17 M17 14V17'),
  ],
  'plate-washer': (p) => [
    path('M4.5 3.5L19.5 3.5'),
    path('M7 3.5L7 8.5'),
    path('M12 3.5L12 8.5'),
    path('M17 3.5L17 8.5'),
    dot(7, 11.5),
    dot(12, 11.5),
    dot(17, 11.5),
    rect(3, 14.5, 18, 6, R(2, p, 3)),
  ],
  'electrophoresis-power-supply': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    rect(6, 7, 6.5, 4.5, R(1, p, 2.25)),
    path('M17 6.5L15 9.5h3L16 12.5'),
    round(8, 16, 1.5, p),
    round(16, 16, 1.5, p),
  ],
  'uv-transilluminator': (p) => [
    rect(3, 15, 18, 6, R(2, p, 3)),
    rect(5.5, 10, 13, 5, R(1, p, 2.5)),
    path('M8 12.5L10.5 12.5'),
    path('M13.5 12.5L16 12.5'),
    path('M12 6.5L12 3'),
    path('M7 7L5 4.5'),
    path('M17 7L19 4.5'),
  ],
  'fluorescence-microscope': (p) => [
    rect(7, 3, 3, 3, R(0.5, p, 1.5)),
    rect(6, 6, 5, 8, R(1, p, 2.5)),
    path('M8.5 14L8.5 16'),
    path('M5 17.5L12 17.5'),
    path('M3.5 21L18 21'),
    path('M11 8c3.5 0 5.5 2.8 5.5 6.3c0 3-1.3 5.2-3.5 6.7'),
    path(
      'M18 2.5C18.3 4.4 19.1 5.2 21 5.5C19.1 5.8 18.3 6.6 18 8.5C17.7 6.6 16.9 5.8 15 5.5C16.9 5.2 17.7 4.4 18 2.5z',
    ),
  ],
  'electron-microscope': (p) => [
    path('M5.5 5.5C5.5 2 10.5 2 10.5 5.5'),
    rect(4, 5.5, 8, 4, R(1, p, 2)),
    rect(5.5, 9.5, 5, 7.5, R(0.5, p, 2.5)),
    path('M2.5 17L21.5 17'),
    path('M4.5 17L4.5 21.5'),
    path('M19.5 17L19.5 21.5'),
    rect(14, 8, 7, 6, R(1, p, 3)),
    path('M17.5 14L17.5 17'),
  ],
  'stereo-microscope': (p) => [
    poly(
      [
        [5.95, 3.56],
        [9.84, 2.59],
        [11.05, 7.44],
        [7.16, 8.41],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [14.16, 2.59],
        [18.05, 3.56],
        [16.84, 8.41],
        [12.95, 7.44],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(6.5, 8, 11, 5.5, R(2, p, 2.75)),
    rect(9.5, 13.5, 5, 2.5, R(0.5, p, 1.25)),
    rect(4, 18.5, 16, 3, R(1.5, p, 1.5)),
    path('M17.5 10.5c1 0 1.5.7 1.5 1.7v6.3'),
  ],
  'cell-counter': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    rect(6.5, 5, 11, 9.5, R(1.5, p, 4.75)),
    round(10, 8.5, 1.5, p),
    round(14, 10, 1.5, p),
    round(10, 12, 0.5, p),
    path('M9 18L15 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'plate-reader': P(8, ['read'], press([3, 4, 5, 6], [12, 19], -1.2)),
  'plate-washer': P(8, ['wash'], ...stagger([4, 5, 6], { x: 0, y: 1.2 })),
  'electrophoresis-power-supply': P(5, ['power'], flicker(2, [16.5, 9.5])),
  'uv-transilluminator': P(7, ['glow'], pop([4, 5, 6], [12, 5], 0.15)),
  'fluorescence-microscope': P(7, ['glow'], pop(6, [18, 5.5], 0.15), press([0, 1, 2], [8.5, 9.5], 0.9)),
  'electron-microscope': P(
    8,
    ['scan'],
    on([0, 1, 2], [8, 17], pulse(1, { t: 0, w: 0.5, y: -1 })),
    on(6, [17.5, 11], pulse(1, { t: 0.3, w: 0.6, s: 0.1 })),
  ),
  'stereo-microscope': P(6, ['focus'], press([0, 1, 2, 3], [12, 16], 1)),
  'cell-counter': P(6, ['count'], pop([2, 3, 4], [12, 9.75], 0.25)),
}
