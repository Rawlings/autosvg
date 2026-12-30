// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dragonfly-nymph': 'science',
  crayfish: 'science',
  'horseshoe-crab': 'science',
  axolotl: 'science',
  salamander: 'science',
  toad: 'science',
  'bird-skull': 'science',
  'fish-skeleton': 'science',
  'frog-skeleton': 'science',
  'snake-skeleton': 'science',
  'bone-cross-section': 'science',
  'muscle-fiber': 'science',
  'red-blood-cell': 'science',
  'white-blood-cell': 'science',
  'newtons-cradle': 'science',
  'inclined-plane': 'science',
}

export const recipes: Record<string, Recipe> = {
  'dragonfly-nymph': () => [
    path('M8 6c0-3 8-3 8 0s-8 3-8 0z'),
    path('M9.57 7.83C8.5 14 9.5 17 12 20C14.5 17 15.5 14 14.43 7.83'),
    path('M9.12 12L14.88 12'),
    path('M9.71 16L14.29 16'),
    path('M9.23 10.02L5.5 8.5L3.5 11M9.26 14L6 14.5L5 18.5M14.74 10L18.5 8.5L20.5 11M14.74 14L18 14.5L19 18.5'),
  ],
  crayfish: () => [
    path('M9.5 10C9.5 5 14.5 5 14.5 10L14.5 14L9.5 14Z'),
    path('M9.5 14L8.5 17.5L6 20.5C9 22 15 22 18 20.5L15.5 17.5L14.5 14'),
    path(
      'M9.5 10C6 10 4 8 5 6M5 6C3 5 3.5 2.5 6 3L5.5 5L7.5 3.5C8 5 7 6 5 6ZM14.5 10C18 10 20 8 19 6M19 6C21 5 20.5 2.5 18 3L18.5 5L16.5 3.5C16 5 17 6 19 6Z',
    ),
    path('M9.5 12.5L6 13.5M14.5 12.5L18 13.5'),
  ],
  'horseshoe-crab': (p) => [
    path('M4 12C4 0 20 0 20 12L17 11.5L15.5 16L8.5 16L7 11.5Z'),
    path('M12 16L12 21.5'),
    round(8.5, 8, 0.5, p),
    round(15.5, 8, 0.5, p),
    path('M7.05 11.5L16.95 11.5'),
  ],
  axolotl: () => [
    path('M6 13c0-7 12-7 12 0 0 6-12 6-12 0z'),
    path(
      'M6.75 10.29C5 9.5 4 8 4 5.5M6 13C4.5 13 3.5 12.5 2.5 11M7 15.62C5.5 16.5 4.5 18 4 19.5M17.25 10.3C19 9.5 20 8 20 5.5M18 13C19.5 13 20.5 12.5 21.5 11M17 15.62C18.5 16.5 19.5 18 20 19.5',
    ),
    dot(9.5, 12),
    dot(14.5, 12),
    path('M10 14.5C11 15.7 13 15.7 14 14.5'),
  ],
  salamander: () => [
    path(
      'M12 2.5C14.5 2.5 14.5 7 12.8 8.5C14.3 11.5 13.8 14.5 12 16.5C11 18.5 12 20.5 15 20C13 23 9 21.5 9.5 18C9.7 16 12 13.5 11.2 8.5C9.5 7 9.5 2.5 12 2.5Z',
    ),
    path('M11.27 8.97L7 8.5L5.5 5.5M13.26 9.58L17 10L18.5 7.5M10.66 14.56L7 15L5.5 18M13.35 14.18L16 15L17 18'),
  ],
  toad: () => [
    path(
      'M3.5 16C3.5 10 5.5 10 6.5 9C5.5 4 11.5 4 12 8C12.5 4 18.5 4 17.5 9C18.5 10 20.5 10 20.5 16C20.5 19 18.5 19.5 16.5 19.5L7.5 19.5C5.5 19.5 3.5 19 3.5 16Z',
    ),
    dot(9, 8),
    dot(15, 8),
    path('M8 13C10 14.5 14 14.5 16 13'),
    dot(6.5, 16),
    dot(17.5, 16),
  ],
  'bird-skull': (p) => [
    path('M3 11C3 3 14 3 15 9L21.5 14.5L14 14.5C12.5 15.5 11 16 9 16C5 16 3 14.5 3 11Z'),
    round(9, 10.5, 3, p),
    path('M14 14.5L20 17'),
    path('M6 15.5C8 20.5 14 19.5 20 17'),
  ],
  'fish-skeleton': () => [
    path('M3 12c1-4 3-6 6-6v12c-3 0-5-2-6-6z'),
    path('M9 12L18 12'),
    path('M12 7.5L12 16.5M15 8.5L15 15.5M18 12L21.5 7.5L21.5 16.5Z'),
    dot(6.5, 10.5),
  ],
  'frog-skeleton': () => [
    path('M8.5 7C8.5 2 15.5 2 15.5 7L12 9Z'),
    path('M12 9L12 15'),
    path('M9.5 10.5L14.5 10.5M12 10.5L8 10.5L6 6M12 10.5L16 10.5L18 6'),
    path('M12 15L7 13L3.5 18L7.5 18.5L6.5 21M12 15L17 13L20.5 18L16.5 18.5L17.5 21'),
  ],
  'snake-skeleton': (p) => [
    path('M6 5C13 3 19 5 19 8.5S7 12 7 15.5S13 20.5 21 19'),
    round(5.5, 5.5, 2, p),
    path('M10 2.5L11 7M14 3L13.5 7.5M16 9.5L17.5 13.5M12 10L13 14.5M8.5 12L11.5 15M11 17L10 21M15 18L15 21.5'),
  ],
  'bone-cross-section': (p) => [
    round(12, 12, 9, p),
    round(12, 12, 4.5, p),
    dot(12, 5),
    dot(19, 12),
    dot(12, 19),
    dot(5, 12),
    dot(10.5, 11),
    dot(13.5, 13.5),
  ],
  'muscle-fiber': () => [
    path('M6 8L18 8C20 8 21.5 10 21.5 12S20 16 18 16L6 16C4 16 2.5 14 2.5 12S4 8 6 8Z'),
    path('M6.5 8C8.5 10 8.5 14 6.5 16'),
    path('M11 8c2 2 2 6 0 8'),
    path('M15.5 8C17.5 10 17.5 14 15.5 16'),
  ],
  'red-blood-cell': () => [
    path('M12 4C17.5 4 21 8 21 12S17.5 20 12 20S3 16 3 12S6.5 4 12 4Z'),
    path('M8 12c0-4 8-4 8 0s-8 4-8 0z'),
  ],
  'white-blood-cell': (p) => [
    round(12, 12, 9, p),
    path('M9 8C11 6.5 14 8 13 10S10 11 10 13S13 14 14 13S17 13 16.5 15S12.5 18 10.5 16.5S10 14 9 12.5S7.5 9 9 8Z'),
    dot(17, 8.5),
    dot(7, 16),
  ],
  'newtons-cradle': (p) => [
    pline(
      [
        [3, 20.5],
        [3, 4],
        [21, 4],
        [21, 20.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(8, 15.5, 2, p),
    round(12, 15.5, 2, p),
    round(16, 15.5, 2, p),
    path('M8 4L8 13.5'),
    path('M12 4L12 13.5'),
    path('M16 4L16 13.5'),
  ],
  'inclined-plane': (p) => [
    poly(
      [
        [1.5, 18],
        [19.5, 18],
        [19.5, 7],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [7.08, 8.7],
        [11.37, 6.12],
        [13.94, 10.41],
        [9.66, 12.98],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dragonfly-nymph': P(5, ['rattle'], rattle(ALL, [12, 11.88], 0.8)),
  crayfish: P(4, ['press'], press(2, [12, 6.47], 1)),
  'horseshoe-crab': P(5, ['swing'], swing(1, [12, 16], 12)),
  axolotl: P(5, ['pop'], pop(ALL, [12, 12.5], 0.08)),
  salamander: P(2, ['boil'], swing(ALL, [12, 12.05], 6)),
  toad: P(6, ['pop'], pop(ALL, [12, 19.5], 0.1)),
  'bird-skull': P(4, ['press'], press([2, 3], [13, 14.5], 1)),
  'fish-skeleton': P(4, ['swing'], swing(ALL, [12.25, 12], 8)),
  'frog-skeleton': P(4, ['press'], press(ALL, [12, 12.13], 1)),
  'snake-skeleton': P(3, ['boil'], swing(ALL, [12.25, 12], 6)),
  'bone-cross-section': P(8, ['pop'], pop(1, [12, 12], 0.15)),
  'muscle-fiber': P(4, ['press'], pop(ALL, [12, 12], 0.08)),
  'red-blood-cell': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'white-blood-cell': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  'newtons-cradle': P(7, ['swing'], swing([1, 4], [8, 4], 25)),
  'inclined-plane': P(2, ['lift'], lift(1, [10.51, 9.56], 1.2)),
}
