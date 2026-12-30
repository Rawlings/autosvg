// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'nut-mix-bag': 'food',
  'trail-mix-pouch': 'food',
  'granola-bar': 'food',
  'oat-canister': 'food',
  'noodle-cup': 'food',
  'instant-soup-packet': 'food',
  'stock-cube': 'food',
  'tea-box': 'food',
  'coffee-bag': 'food',
  'butter-dish': 'food',
}

export const recipes: Record<string, Recipe> = {
  'nut-mix-bag': () => [
    path('M6 3L7.5 4L9 3L10.5 4L12 3L13.5 4L15 3L16.5 4L18 3L18 7C19 10 19 15 18 18L18 21L6 21L6 18C5 15 5 10 6 7Z'),
    path(
      'M12 8C14 8 15 9.4 14.6 11.1C14.4 12 14.4 12.3 14.8 13.2C15.7 15.2 14.2 17.3 12 17.3S8.3 15.2 9.2 13.2C9.6 12.3 9.6 12 9.4 11.1C9 9.4 10 8 12 8Z',
    ),
    dot(12, 10.5),
    dot(12, 14.5),
  ],
  'trail-mix-pouch': (p) => [
    path('M5.5 2.5h13c.8 5.5 2 11.5 2 17 0 1.2-.8 2-2 2h-13c-1.2 0-2-.8-2-2 0-5.5 1.2-11.5 2-17z'),
    path('M4.89 6.5L19.11 6.5'),
    round(9, 12, 2.5, p),
    path('M15.3 9.5c1.7 1.6 2.4 2.9 2.2 4.1-.2 1.3-1.1 2-2.2 2s-2-.7-2.2-2c-.2-1.2.5-2.5 2.2-4.1z'),
    path(
      'M8.5 18c0-1 .9-1.6 1.9-1.3.6-.7 1.8-.7 2.4 0 1.1-.3 2.1.3 2 1.3s-1.1 1.5-2.1 1.2c-.6.5-1.6.5-2.2 0-1 .3-2-.2-2-1.2z',
    ),
  ],
  'granola-bar': (p) => [
    poly(
      [
        [9.82, 7.82],
        [9.82, 10.65],
        [13, 11],
        [13.35, 14.18],
        [16.18, 14.18],
        [8.76, 21.61],
        [2.39, 15.24],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path(
      'M9.82 9.23L13 6.05C12.79 4.42 14.41 3.22 15.83 3.93C16.89 2.16 19.15 2.73 19.51 4.49C21.49 4.64 22.19 7.18 20.35 8.17C20.99 9.8 19.58 11.21 17.95 11L14.77 14.18',
    ),
    round(17, 5.5, 1, p),
    dot(17, 9.5),
    path('M4.51 13.12L10.88 19.49'),
  ],
  'oat-canister': (p) => [
    rect(5.5, 3, 13, 3.5, R(1.5, p, 1.75)),
    rect(6, 6.5, 12, 14.5, R(2, p, 6)),
    path('M12 18.5L12 9'),
    path('M9 9.5C9 11.3 10 12.5 12 12.5C14 12.5 15 11.3 15 9.5'),
    path('M9 13.5C9 15.3 10 16.5 12 16.5C14 16.5 15 15.3 15 13.5'),
  ],
  'noodle-cup': (p) => [
    poly(
      [
        [5, 11],
        [19, 11],
        [17, 21.5],
        [7, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 11L20 11'),
    path('M4 5.5L20 3'),
    path('M9 4.73C8 6.7 10 8.8 9 11'),
    path('M13 4.1C12 6.5 14 9 13 11'),
    path('M5.97 16L18.03 16'),
  ],
  'instant-soup-packet': () => [
    path(
      'M5 3L6.75 4L8.5 3L10.25 4L12 3L13.75 4L15.5 3L17.25 4L19 3L19 20C19 20.6 18.6 21 18 21L6 21C5.4 21 5 20.6 5 20Z',
    ),
    path('M5 7L19 7'),
    path('M7.5 14.5L16.5 14.5C16.5 17.3 14.5 19 12 19S7.5 17.3 7.5 14.5Z'),
    path('M9.5 12C8.7 11.2 10.3 10.3 9.5 9.5'),
    path('M12 12C11.2 11.2 12.8 10.3 12 9.5'),
    path('M14.5 12C13.7 11.2 15.3 10.3 14.5 9.5'),
  ],
  'stock-cube': (p) => [
    poly(
      [
        [12, 2.5],
        [16.5, 5],
        [16.5, 9.5],
        [12, 12],
        [7.5, 9.5],
        [7.5, 5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7.64, 5.08],
        [12, 7.5],
        [16.36, 5.08],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 7.36L12 11.86'),
    path('M4 15L20 15L20 16.5C20 19.2 18 21 15.5 21L8.5 21C6 21 4 19.2 4 16.5Z'),
    path('M2.5 15L21.5 15'),
  ],
  'tea-box': (p) => [
    rect(2.5, 8, 12, 13.5, R(1.5, p, 6)),
    path('M2.5 11.5L14.5 11.5'),
    path('M5.3 18.8c0-2.8 2.1-4.6 6.2-4.6 0 3-2.3 4.6-6.2 4.6z'),
    path('M8.5 8c0-6.5 10.5-7 10.5 0v4.5'),
    rect(16.5, 12.5, 5, 5.5, R(1, p, 2.5)),
  ],
  'coffee-bag': (p) => [
    poly(
      [
        [7, 3],
        [17, 3],
        [17, 7],
        [19, 21],
        [5, 21],
        [7, 7],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M7 7L17 7'),
    path('M12 10.5C14 10.5 15.5 12.2 15.5 14.5S14 18.5 12 18.5S8.5 16.8 8.5 14.5S10 10.5 12 10.5Z'),
    path('M12.82 10.6C13.3 13.2 10.6 15.2 11.18 18.4'),
  ],
  'butter-dish': (p) => [
    path('M3 15.5L21 15.5C20.5 17.5 19 18.5 17 18.5L7 18.5C5 18.5 3.5 17.5 3 15.5Z'),
    poly(
      [
        [5.5, 9.5],
        [9, 6],
        [19, 6],
        [19, 12],
        [15.5, 15.5],
        [5.5, 15.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.5 9.5L15.5 9.5L15.5 15.5'),
    path('M15.5 9.5L18.71 6.29'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'nut-mix-bag': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'trail-mix-pouch': P(5, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'granola-bar': P(5, ['nudge'], lift([1, 2, 3], [15.62, 8.52], 1)),
  'oat-canister': P(5, ['rattle'], rattle(ALL, [12, 21], 1)),
  'noodle-cup': P(6, ['lift'], lift([2, 3, 4], [12, 7], 1)),
  'instant-soup-packet': P(6, ['steam'], ...stagger([3, 4, 5], { x: 0, y: -1.2 })),
  'stock-cube': P(5, ['drop'], lift([0, 1, 2], [12, 7.25], 1.5)),
  'tea-box': P(5, ['swing'], swing([3, 4], [8.5, 8], 8)),
  'coffee-bag': P(4, ['rattle'], rattle(ALL, [12, 21], 1)),
  'butter-dish': P(4, ['slide'], lift([1, 2, 3], [12.25, 10.75], 1)),
}
