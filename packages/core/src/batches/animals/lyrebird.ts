// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  lyrebird: 'animals',
  'secretary-bird': 'animals',
  roadrunner: 'animals',
  'bird-nest': 'animals',
  'blue-whale': 'animals',
  'sperm-whale': 'animals',
}

export const recipes: Record<string, Recipe> = {
  lyrebird: () => [
    path('M10.19 16.44C5 16.5 2.5 12 5 8.5C6.5 6.5 6 4.5 3.5 3C8.5 2.5 10.5 6.5 9 9.5C7.5 12 8.5 13.5 10.86 13.41'),
    path(
      'M14.44 16.59C19 16.5 21.5 12 19 8.5C17.5 6.5 18 4.5 20.5 3C15.5 2.5 13.5 6.5 15 9.5C16.5 12 16 13.5 14.05 13.57',
    ),
    path(
      'M10 18.5C10 16.5 10.5 15 11 14C10.5 12.5 11 10.5 12.5 10.5C13.5 10.5 14 11 14 11.5L15.5 12L14 13C14 14 14.5 15 14.5 16C14.5 17.5 13.5 18.5 12 18.5z',
    ),
    path('M11 18.5L11 21.5'),
    path('M13 18.35L13 21.5'),
  ],
  'secretary-bird': (p) => [
    path('M11 11C13 9.5 16.5 10 17.5 11.5L21 17C17 16 12.5 15 11 11z'),
    path(
      'M11 11C9.5 10 10.5 8.5 10.5 7C10.5 5.5 9.5 4.5 8 4.5C6.5 4.5 6 5.5 6 6.5C4.5 6.5 3.5 7.5 4 9C4.8 8 5.5 7.8 6.5 8',
    ),
    path('M9.44 4.89L13 2.5'),
    path('M10.3 6L15 4.5'),
    pline(
      [
        [13, 13.89],
        [13, 21.5],
        [11, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15.38, 15.27],
        [16.5, 21.5],
        [14.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  roadrunner: (p) => [
    path(
      'M7 9C8 7.5 10 7.5 11 9C11.8 10.2 12.5 10.5 14 10.5C16 10.5 17 12 16.5 13.5C15.5 16 11.5 16.5 9.5 14.5C8 13 8.5 11 7 9z',
    ),
    path('M14.54 10.54L19.5 3.5L21.5 5L16.39 11.75'),
    path('M7 9L2.5 11L7.97 11'),
    path('M7.61 8.35L7 4.5'),
    path('M9 7.88L10 5'),
    pline(
      [
        [11.11, 15.48],
        [8, 20.5],
        [6, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [13.48, 15.67],
        [15.5, 20.5],
        [17.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'bird-nest': () => [
    path('M3 11L21 11C20 15.5 16.5 18 12 18C7.5 18 4 15.5 3 11Z'),
    path('M6.5 11C5.8 8.5 6.8 6 8.5 6C10.2 6 11.2 8.5 10.5 11'),
    path('M13.5 11C12.8 8.5 13.8 6 15.5 6C17.2 6 18.2 8.5 17.5 11'),
    path('M4.3 14C8 14.5 13 13.5 17 11'),
    path('M19.7 14C16 14.5 11 13.5 7 11'),
  ],
  'blue-whale': () => [
    path(
      'M2.5 11C2.5 8.5 5 7 9 7.5C13 8 16 10 18.5 11C19 9.5 20 8 21.5 7.5C21.8 9.5 21 11 20 11.8C21 12.5 21.8 14 21.5 16C20 15.5 18.8 14 18.5 13C16 15 12.5 16.5 9 16.5C5 16.5 2.5 14 2.5 11Z',
    ),
    path('M2.6 12C6 12 9 12.5 12 12'),
    dot(6.5, 10),
    path('M5 14.2C7 14.5 9 14.5 11 14'),
  ],
  'sperm-whale': () => [
    path(
      'M2.5 10.5C2.5 9 3.5 8.5 5 8.5L10.5 8.5C13.5 8.5 15.5 12 18.5 13C19 11.5 19.7 10 21 9.5C21.5 11.5 20.8 13 19.8 14C20.8 15 21.5 16.5 21 18C19.5 17.5 18.5 16.5 18 15.5C15.5 17.5 11.5 18.5 7.5 18.5C4.5 18.5 2.5 17.5 2.5 15.5Z',
    ),
    path('M2.5 15.5L9 15.5'),
    dot(10.5, 13.5),
    path('M5.5 8.5C5.5 6.5 4.5 5.5 3 5.5'),
    path('M5.5 8.5C5.5 6.5 6.5 5.5 8 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  lyrebird: P(5, ['flare'], swing(0, [11, 16], -8), swing(1, [13, 16], 8)),
  'secretary-bird': P(6, ['peck'], swing([1, 2, 3], [11, 11], -10)),
  roadrunner: P(7, ['dash'], lift(ALL, [12, 12], 1)),
  'bird-nest': P(5, ['rock'], swing(ALL, [12, 18], 6)),
  'blue-whale': P(4, ['swim'], swing(ALL, [12, 12], 4)),
  'sperm-whale': P(
    5,
    ['spout'],
    on([3, 4], [5.5, 8.5], pulse(1, { y: -0.8, s: 0.15 })),
    on([0, 1, 2], [11.83, 13.5], pulse(1, { t: 0.4, w: 0.5, y: 0.6 })),
  ),
}
