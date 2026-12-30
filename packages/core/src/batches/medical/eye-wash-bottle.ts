// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'eye-wash-bottle': 'medical',
  'gauze-roll': 'medical',
  'adhesive-bandage': 'medical',
  'triage-tag': 'medical',
  'epinephrine-injector': 'medical',
  'naloxone-spray': 'medical',
  'pocket-mask': 'medical',
  'cold-compress': 'medical',
  'burn-dressing': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'eye-wash-bottle': (p) => [
    rect(6, 10, 12, 11.5, R(3, p, 5.75)),
    path('M8.5 4C8.5 2 15.5 2 15.5 4C15.5 6 14 7 14 8.5L10 8.5C10 7 8.5 6 8.5 4Z'),
    rect(9.5, 8, 5, 2, R(0.5, p, 1)),
    path('M8.5 15.5C10.5 12.5 13.5 12.5 15.5 15.5C13.5 18.5 10.5 18.5 8.5 15.5Z'),
    dot(12, 15.5),
  ],
  'gauze-roll': (p) => [
    round(9.5, 12, 6.5, p),
    round(9.5, 12, 2.5, p),
    path('M9.5 18.5L21.5 18.5L21.5 12L16 12'),
    path('M18 15.25L19.5 15.25'),
  ],
  'adhesive-bandage': (p) => [
    poly(
      [
        [1.75, 16.6],
        [16.6, 1.75],
        [22.25, 7.4],
        [7.4, 22.25],
      ],
      [4, 4, 4, 4],
      p,
    ),
    poly(
      [
        [7.76, 12],
        [12, 7.76],
        [16.24, 12],
        [12, 16.24],
      ],
      [1, 1, 1, 1],
      p,
    ),
    dot(11, 12),
    dot(13, 12),
  ],
  'triage-tag': (p) => [
    poly(
      [
        [8, 5.5],
        [10.5, 2.5],
        [13.5, 2.5],
        [16, 5.5],
        [18, 6.5],
        [18, 21.5],
        [6, 21.5],
        [6, 6.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 7, 1.5, p),
    path('M6 12L18 12'),
    path('M6 15.5L18 15.5'),
    path('M6 18.5L18 18.5'),
  ],
  'epinephrine-injector': (p) => [
    poly(
      [
        [14.3, 5.71],
        [18.54, 9.95],
        [9.7, 18.79],
        [5.46, 14.55],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [11.47, 2.45],
        [14.3, 5.28],
        [12.53, 7.05],
        [9.7, 4.22],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    poly(
      [
        [11.82, 17.81],
        [13.94, 19.93],
        [12.18, 21.69],
        [10.06, 19.57],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M13.77 10.23L10.23 13.77M10.23 10.23L14.25 14.24'),
  ],
  'naloxone-spray': (p) => [
    path('M10 9L10 4.5A2 2 0 0 1 14 4.5L14 9Z'),
    rect(4, 9, 16, 3.5, R(1.5, p, 1.75)),
    path('M9 12.5L9 16L15 16L15 12.5'),
    rect(7.5, 16, 9, 5.5, R(1.5, p, 2.75)),
  ],
  'pocket-mask': (p) => [
    rect(3, 17.5, 18, 4, R(2, p, 2)),
    path('M5.5 17.5C6.5 12.5 9 10 12.5 10S18.5 12.5 19 17.5'),
    rect(10.5, 6.5, 4, 3.5, R(0.5, p, 1.75)),
    rect(4, 3.5, 10.5, 3, R(1, p, 1.5)),
  ],
  'cold-compress': (p) => [
    round(12, 12, 8.5, p),
    rect(4, 5.5, 16, 5, R(2, p, 2.5)),
    path('M8 14.5L9.5 14.5'),
    path('M14.5 14.5L16 14.5'),
    path('M9.5 17.5C11 16.5 13 16.5 14.5 17.5'),
  ],
  'burn-dressing': (p) => [
    rect(3, 4.5, 18, 15, R(3, p, 7.5)),
    path(
      'M12 7.5C12.5 10 15.5 11 15.5 13.5A3.5 3.5 0 0 1 8.5 13.5C8.5 12 9.5 11 10 10.5C10.5 11.5 11 12 11.5 12C11 10.5 11 9 12 7.5Z',
    ),
    path('M6.5 4.5L6.5 19.5'),
    path('M17.5 4.5L17.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'eye-wash-bottle': P(5, ['press'], press([3, 4], [12, 15.5], 0.8)),
  'gauze-roll': P(4, ['swing'], swing([0, 1], [9.5, 12], 20)),
  'adhesive-bandage': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'triage-tag': P(5, ['swing'], swing(ALL, [12, 2.5], 8)),
  'epinephrine-injector': P(4, ['press'], press(ALL, [6.08, 21.36], 1)),
  'naloxone-spray': P(4, ['press'], press(3, [12, 21.5], 1.2)),
  'pocket-mask': P(4, ['press'], press([1, 2, 3], [11.5, 17.5], 0.8)),
  'cold-compress': P(5, ['rattle'], rattle(1, [12, 8], 0.8)),
  'burn-dressing': P(4, ['flicker'], flicker(1, [12, 17])),
}
