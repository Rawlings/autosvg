// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'handheld-console': 'computing',
  'smart-speaker': 'computing',
  'smart-watch': 'computing',
  'fitness-band': 'computing',
  'e-reader': 'computing',
  'action-camera': 'computing',
  'security-camera': 'computing',
  drone: 'computing',
  'soldering-iron': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'handheld-console': (p) => [
    rect(2.5, 6, 19, 12, R(3.5, p, 6)),
    rect(8, 8.5, 8, 7, R(1, p, 3.5)),
    path('M3.8 12h3M5.3 10.5v3'),
    dot(18.5, 10.5),
    dot(18.5, 13.5),
  ],
  'smart-speaker': () => [
    path('M7.5 7C7.5 4 16.5 4 16.5 7L16.5 17C16.5 20 7.5 20 7.5 17Z'),
    path('M7.5 7C7.5 9.5 16.5 9.5 16.5 7'),
    path('M4.5 8C3 10 3 13 4.5 15'),
    path('M19.5 8C21 10 21 13 19.5 15'),
  ],
  'smart-watch': (p) => [
    rect(6, 6, 12, 12, R(3.5, p, 6)),
    pline(
      [
        [8.54, 6.13],
        [9, 2.5],
        [15, 2.5],
        [15.46, 6.13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8.54, 17.87],
        [9, 21.5],
        [15, 21.5],
        [15.46, 17.87],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8.5, 12.5],
        [10.5, 12.5],
        [11.5, 10],
        [13, 14.5],
        [14, 12.5],
        [15.5, 12.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'fitness-band': (p) => [
    rect(8, 6.5, 8, 11, R(4, p, 4)),
    pline(
      [
        [9.5, 7.5],
        [10, 2.5],
        [14, 2.5],
        [14.5, 7.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [9.5, 16.5],
        [10, 21.5],
        [14, 21.5],
        [14.5, 16.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 10.5L12 13.5'),
  ],
  'e-reader': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    rect(7, 5, 10, 11.5, R(0.5, p, 5)),
    path('M9.5 8.5L14.5 8.5'),
    path('M9.5 11.5L14.5 11.5'),
    path('M11 19L13 19'),
  ],
  'action-camera': (p) => [
    rect(2.5, 4, 19, 13, R(2.5, p, 6.5)),
    rect(10.5, 6, 9, 9, R(1.5, p, 4.5)),
    round(15, 10.5, 2.5, p),
    rect(5, 7, 3.5, 3.5, R(0.5, p, 1.75)),
    poly(
      [
        [8.5, 17],
        [15.5, 17],
        [15.5, 20.5],
        [8.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 17L12 20.5'),
  ],
  'security-camera': (p) => [
    poly(
      [
        [4, 6.5],
        [19, 4.5],
        [20, 10.5],
        [5, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    pline(
      [
        [11, 11.8],
        [11, 16.5],
        [5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5 14L5 19.5'),
    dot(16.5, 8),
  ],
  drone: (p) => [
    round(6, 6, 3, p),
    round(18, 6, 3, p),
    round(6, 18, 3, p),
    round(18, 18, 3, p),
    rect(9, 9, 6, 6, R(2, p, 3)),
    path('M9.59 9.59L8.12 8.12M14.41 9.59L15.88 8.12M9.59 14.41L8.12 15.88M14.41 14.41L15.88 15.88'),
  ],
  'soldering-iron': (p) => [
    poly(
      [
        [17.27, 1.99],
        [21.51, 6.23],
        [13.73, 14.01],
        [9.49, 9.77],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M11.61 11.89L7 16.5'),
    path('M6 15.5L8 17.5L3.5 20Z'),
    path('M19 11.5c3 3 0 6-4 5.5s-4 2-2 4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'handheld-console': P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  'smart-speaker': P(4, ['flicker'], flicker([2, 3], [12, 11])),
  'smart-watch': P(4, ['flicker'], flicker(3, [12, 12])),
  'fitness-band': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'e-reader': P(5, ['stagger'], ...stagger([2, 3], { x: 1, y: 0 })),
  'action-camera': P(6, ['pop'], pop([1, 2], [15, 10.5], 0.12)),
  'security-camera': P(4, ['swing'], swing([0, 3], [11, 11.5], 8)),
  drone: P(6, ['lift'], lift(ALL, [12, 21], 1)),
  'soldering-iron': P(4, ['lift'], lift(ALL, [11.99, 21], 1)),
}
