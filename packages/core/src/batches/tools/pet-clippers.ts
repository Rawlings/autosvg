// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pet-clippers': 'tools',
  'slicker-brush': 'tools',
  'deshedding-tool': 'tools',
  'grooming-table': 'tools',
  'pet-dryer': 'tools',
  'hoof-knife': 'tools',
  'wool-shears': 'tools',
  'cattle-clippers': 'tools',
  'lead-rope': 'tools',
  halter: 'tools',
  saddle: 'tools',
  stirrup: 'tools',
  'riding-crop': 'tools',
  'feed-bucket': 'tools',
  'hay-net': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pet-clippers': (p) => [
    path('M7 8H17L16 19C15.8 20.5 15 21.5 13.5 21.5H10.5C9 21.5 8.2 20.5 8 19Z'),
    path('M7 8V5.5H17V8M7 5.5V3M9.5 5.5V3M12 5.5V3M14.5 5.5V3M17 5.5V3'),
    round(12, 16, 2, p),
    dot(10, 13),
    dot(12, 12),
    dot(14, 13),
  ],
  'slicker-brush': (p) => [
    rect(2.5, 6.5, 12.5, 4.5, R(2, p, 2.25)),
    path('M4.5 11V15L6 16.5M8 11V15L9.5 16.5M11.5 11V15L13 16.5'),
    path('M15 8.5C17.5 8.5 17 13.5 21.5 14V17C16 16.5 16.5 11 13.5 11'),
  ],
  'deshedding-tool': (p) => [
    rect(4, 6, 16, 5, R(2, p, 2.5)),
    path('M6 6V3.5M9 6V3.5M12 6V3.5M15 6V3.5M18 6V3.5'),
    path('M10 11V14C10 15 9 15.5 9 17V19C9 22.3 15 22.3 15 19V17C15 15.5 14 15 14 14V11'),
    path('M12 16.5L12 18.5'),
  ],
  'grooming-table': (p) => [
    rect(2.5, 15.5, 19, 2.5, R(1, p, 1.25)),
    path('M5.5 18V21.5M18.5 18V21.5'),
    path('M7 15.5V10H12.5L13 6.5L14.8 7.8L17 9.8L16 11.3H14.8V15.5'),
    path('M7 10L4.5 7.5'),
    path('M20 15.5L20 3.5L14 3.5L14 7.15'),
  ],
  'pet-dryer': (p) => [
    path('M8.5 4H20.5V13H8.5C6 13 3.5 11 3.5 8.5S6 4 8.5 4Z'),
    path('M11 13L9.5 20.5H14L15.5 13'),
    round(9.5, 10, 1.5, p),
    dot(7, 8),
    dot(9.5, 7),
    dot(12, 8),
  ],
  'hoof-knife': (p) => [
    path('M11.5 10.5L17 5C18.5 3.5 21 3.5 21 6C21 7.5 19 8 18.5 6.8C18.5 9 17 10.5 13.5 12.5Z'),
    poly(
      [
        [2.62, 18.32],
        [11.81, 10.61],
        [14.7, 14.06],
        [5.51, 21.77],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7 17.3L10 14.8'),
  ],
  'wool-shears': (p) => [
    poly(
      [
        [11, 1.5],
        [11, 12],
        [7, 12],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 1.5],
        [17, 12],
        [13, 12],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M9 12C9 13.5 7.5 14.5 7.5 17C7.5 21.5 16.5 21.5 16.5 17C16.5 14.5 15 13.5 15 12'),
  ],
  'cattle-clippers': () => [
    path('M8 5L5 5L2.8 6.5L5 8L2.8 9.5L5 11L2.8 12.5L5 14L8 14Z'),
    path('M8 6.5L16.5 6.5C19.5 6.5 21.5 7.8 21.5 9.5S19.5 12.5 16.5 12.5L8 12.5'),
    path('M11.5 6.5L11.5 12.5M14.5 6.5L14.5 12.5'),
    path('M17.5 12.5C17.5 17 13 14.5 12.5 19'),
  ],
  'lead-rope': (p) => [
    path('M9 5C12.5 5 14.5 8 14.5 13S12.5 21.5 9 21.5S3.5 18 3.5 13S5.5 5 9 5Z'),
    path('M9 5C7.5 7 7 10 7 13.5S8 19.5 10.09 21.38'),
    rect(6.5, 2.5, 5, 4.5, R(1, p, 2.25)),
    path('M11.5 4C17 3.5 18.5 7 18.5 12'),
    rect(17, 12, 3, 5, R(1.5, p, 1.5)),
    path('M18.5 17V19C18.5 21.3 21.5 21 21.3 18.8'),
  ],
  halter: (p) => [
    path(
      'M11 3L12.5 5.5C16 6 18 8.5 19 11L21 16C21.5 19 18 21 16.5 18.5L13.5 14.5C11.5 14 10.5 15 10.5 17L11 21H4C3.5 14 5 8 9 6Z',
    ),
    path('M13.8 14.8L19.39 11.97M15.3 17L20.31 14.28'),
    path('M9 6L16.5 13.4'),
    round(14, 18.5, 1.5, p),
  ],
  saddle: () => [
    path(
      'M3 6C5.5 6 6.5 8 10 8S14 6.5 15.5 4.5C17 3 19 4 19 6C20.5 7.5 21 9 20.5 10.5L16.5 10.5C16.5 14 14.5 16 11.5 16S7 13.5 7 11C4.5 10.5 3 8.5 3 6Z',
    ),
    path('M11.5 11L11.5 16.6'),
    path('M9 20.5L9 19C9 15.8 14 15.8 14 19L14 20.5Z'),
  ],
  stirrup: (p) => [
    rect(9, 2.5, 6, 4, R(1.5, p, 2)),
    path('M11 4.5L13 4.5'),
    path('M10 6.5C6.5 8 4.5 12 4.5 18M14 6.5C17.5 8 19.5 12 19.5 18'),
    path('M7.5 18C7.5 12.5 9 9.5 12 9.5S16.5 12.5 16.5 18'),
    rect(3.5, 18, 17, 3.5, R(1.5, p, 1.75)),
  ],
  'riding-crop': (p) => [
    poly(
      [
        [7.47, 14.32],
        [9.95, 16.8],
        [5, 21.75],
        [2.52, 19.27],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M8.7 15.5L17.5 6.7'),
    poly(
      [
        [19.27, 2.53],
        [21.74, 5.01],
        [17.85, 8.89],
        [15.38, 6.42],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M5 19.3C3 18 3 15.5 5.5 14.5'),
  ],
  'feed-bucket': () => [
    path('M4.5 8.5L19.5 8.5L17.5 18.5C17.3 19.3 16.8 20 16 20L8 20C7.2 20 6.7 19.3 6.5 18.5Z'),
    path('M6 8.5C6 6 8 4.5 9.5 5.5C10 3.5 13.5 3 14.5 5C16.5 4.5 18 6 18 8.5'),
    path('M5.3 12L18.7 12'),
  ],
  'hay-net': (p) => [
    round(12, 4, 1.5, p),
    path('M12 5.6C9 8 4.5 10.5 4.5 15C4.5 19 8 21.5 12 21.5S19.5 19 19.5 15C19.5 10.5 15 8 12 5.6Z'),
    path('M5.63 11.32L15.2 20.9M4.7 16.5L9 20.8M9.7 7.5L19.2 17'),
    path('M18.37 11.32L8.8 20.9M19.3 16.5L15 20.8M14.3 7.5L4.8 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pet-clippers': P(6, ['buzz'], rattle(ALL, [12, 12.25], 0.8)),
  'slicker-brush': P(3, ['brush'], press(ALL, [12, 11.75], 1.2)),
  'deshedding-tool': P(4, ['brush'], press(ALL, [12, 12.49], 1.2)),
  'grooming-table': P(5, ['sway'], swing(3, [7, 10], 14)),
  'pet-dryer': P(6, ['buzz'], rattle(ALL, [12, 12.25], 0.8)),
  'hoof-knife': P(3, ['scrape'], press(ALL, [12.22, 12.46], 1.2)),
  'wool-shears': P(3, ['snip'], swing(0, [12, 17], 4), swing(1, [12, 17], -4)),
  'cattle-clippers': P(4, ['buzz'], rattle(ALL, [12.15, 12], 0.8)),
  'lead-rope': P(6, ['sway'], swing(ALL, [12.4, 2.5], 5)),
  halter: P(4, ['nod'], swing(ALL, [3.91, 21], 4)),
  saddle: P(3, ['bob'], lift(ALL, [11.84, 20.5], 1)),
  stirrup: P(5, ['sway'], swing(ALL, [12, 2.5], 6)),
  'riding-crop': P(4, ['flick'], swing(ALL, [3.22, 21.05], 8)),
  'feed-bucket': P(3, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'hay-net': P(4, ['sway'], swing(ALL, [12, 2.5], 5)),
}
