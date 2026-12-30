// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'neck-brush': 'beauty',
  'disinfectant-jar': 'beauty',
  'blade-dispenser': 'beauty',
  'bath-bomb': 'beauty',
  'bath-salt-jar': 'beauty',
  'body-scrub-jar': 'beauty',
  loofah: 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'neck-brush': (p) => [
    path('M7.64 10.87L9.78 2.87C14.13 3.91 18.73 7.77 20.5 11.87L13 15.37Z'),
    path('M8.79 11.83L12.46 5.12M12.17 14.02L17.82 9.62'),
    poly(
      [
        [7.26, 10.55],
        [13.39, 15.69],
        [11.78, 17.6],
        [5.65, 12.46],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M7.95 14.39L3.77 19.37C2.81 20.52 4.34 21.8 5.3 20.65L9.48 15.67'),
  ],
  'disinfectant-jar': (p) => [
    rect(5, 8, 14, 2.5, R(1, p, 1.25)),
    path('M6.5 10.5L6.5 19.5C6.5 20.7 7.3 21.5 8.5 21.5L15.5 21.5C16.7 21.5 17.5 20.7 17.5 19.5L17.5 10.5'),
    path('M9 8V3h7v5M11 3v3M13 3v3'),
    path('M6.5 14C8.5 13 10 13 12 14S15.5 15 17.5 14'),
  ],
  'blade-dispenser': (p) => [
    rect(4, 12, 16, 9.5, R(2.5, p, 4.75)),
    path('M8.5 12L8.5 9L7 9L7 6L8.5 6L8.5 3L15.5 3L15.5 6L17 6L17 9L15.5 9L15.5 12'),
    round(12, 7.5, 1.5, p),
    path('M9 17L15 17'),
  ],
  'bath-bomb': (p) => [
    round(12, 14.5, 7, p),
    path('M5 14.5C9 17.5 15 17.5 19 14.5'),
    round(8, 4.5, 1.5, p),
    round(14, 4, 1, p),
    dot(17.5, 6.5),
  ],
  'bath-salt-jar': (p) => [
    rect(8.5, 2.5, 7, 3.5, R(1, p, 1.75)),
    path(
      'M9 5.89L9 8C7 8.5 6 10 6 12L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 12C18 10 17 8.5 15 8L15 5.89',
    ),
    poly(
      [
        [9.1, 12.58],
        [11.92, 13.6],
        [10.9, 16.42],
        [8.08, 15.4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12.58, 16.1],
        [15.4, 15.08],
        [16.42, 17.9],
        [13.6, 18.92],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'body-scrub-jar': (p) => [
    rect(4.5, 4.5, 15, 4, R(1.5, p, 2)),
    path('M5.5 8.5L5.5 17C5.5 18.8 6.7 20 8.5 20L15.5 20C17.3 20 18.5 18.8 18.5 17L18.5 8.5'),
    dot(9, 13),
    dot(12.5, 15.5),
    dot(15.5, 12),
    dot(9.5, 16.5),
  ],
  loofah: () => [
    path(
      'M9 8C7 7.5 5 9 5.5 11C3.5 11.5 3 14 4.5 15.5C3.5 17.5 5 19.5 7 19C7.5 21 10 22 12 20.5C14 22 16.5 21 17 19C19 19.5 20.5 17.5 19.5 15.5C21 14 20.5 11.5 18.5 11C19 9 17 7.5 15 8C13.5 6.5 10.5 6.5 9 8Z',
    ),
    path('M8 13C9 11.5 11 11.5 11.5 13M13 15.5C14 14 16 14 16.5 15.5M9 17C10 16 11.5 16 12 17'),
    path('M10.53 7C8 2 16 2 13.47 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'neck-brush': P(4, ['swing'], swing(ALL, [11.98, 11.99], 10)),
  'disinfectant-jar': P(4, ['swing'], swing(2, [12, 8], 8)),
  'blade-dispenser': P(4, ['lift'], lift([1, 2], [12, 7.5], 1)),
  'bath-bomb': P(5, ['rattle'], rattle([0, 1], [12, 21.5], 0.8)),
  'bath-salt-jar': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'body-scrub-jar': P(6, ['press'], press(0, [12, 8.5], 0.8)),
  loofah: P(3, ['swing'], swing(ALL, [12, 2.5], 8)),
}
