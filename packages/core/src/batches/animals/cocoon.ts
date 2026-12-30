// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cocoon: 'animals',
  'stag-beetle': 'animals',
  'rhino-beetle': 'animals',
  firefly: 'animals',
  'cricket-insect': 'animals',
  cockroach: 'animals',
  fly: 'animals',
  flea: 'animals',
}

export const recipes: Record<string, Recipe> = {
  cocoon: () => [
    path('M4 3.5L20 3.5'),
    path('M12 3.5L12 6.5'),
    path('M12 6.5C15 6.5 17 10 17 14C17 18 14.5 21.5 12 21.5C9.5 21.5 7 18 7 14C7 10 9 6.5 12 6.5z'),
    path('M7.3 11.5C10 13 13.5 13 16.5 10.8'),
    path('M7.2 16C10 17.5 13.5 17.5 16.91 15.32'),
  ],
  'stag-beetle': () => [
    path('M8.5 11H15.5L14.5 8.5H9.5z'),
    path('M7.5 11H16.5C17.5 17 15.5 21 12 21C8.5 21 6.5 17 7.5 11z'),
    path('M12 11L12 21'),
    path('M9.8 8.5C7 7.5 6.5 4.5 9.5 3C8.8 4.5 9.3 5.5 10.8 6'),
    path('M14.2 8.5C17 7.5 17.5 4.5 14.5 3C15.2 4.5 14.7 5.5 13.2 6'),
    path('M7.3 13L4.5 12L3 9.5M16.7 13L19.5 12L21 9.5'),
    path('M7.8 17.5L5 18.5L4 21.5M16.2 17.5L19 18.5L20 21.5'),
  ],
  'rhino-beetle': () => [
    path('M9.5 18C8.5 12.5 11.5 8 16 8C19.5 8 21.5 11.5 21.5 18z'),
    path(
      'M10.2 11.79C9 11.5 8.3 11.6 7.7 11.9C6 10 4.5 7.5 3.5 4C2.5 8.5 3.5 11.5 5.8 13.4C5 14.5 4.5 16 4.5 18L9.5 18',
    ),
    dot(7, 15.5),
    path('M8 18L6.5 21M13 18L12 21M18 18L19.5 21'),
  ],
  firefly: () => [
    path('M12 5.5C13.7 5.5 15 6.8 15 8.5H9C9 6.8 10.3 5.5 12 5.5z'),
    path('M9 8.5H15V13C15 16 13.7 18 12 18C10.3 18 9 16 9 13z'),
    path('M9 13L15 13'),
    path('M9 9.5C5.5 8 3 10 2.8 13C5.5 13.5 7.5 12.5 9 11'),
    path('M15 9.5C18.5 8 21 10 21.2 13C18.5 13.5 16.5 12.5 15 11'),
    path('M10.5 5.8L9 2.5M13.5 5.8L15 2.5'),
    path('M8 17.5L5.5 19.5M16 17.5L18.5 19.5'),
    path('M12 19.8L12 21.6'),
  ],
  'cricket-insect': () => [
    path(
      'M3.5 14C3.5 12.5 5 11.5 7 11.5C10 11.5 12 11.5 14 12L20 14C18.5 16 15 16.5 11 16.5H7C4.5 16.5 3.5 15.5 3.5 14z',
    ),
    dot(6, 14),
    path('M11 14L16 5L19.5 19H21.5'),
    path('M7 16.5L6 19.5L4 19.5'),
    path('M11 16.5L11.5 19.5L9.5 19.5'),
    path('M4.56 12.14C5 8 7.5 5 11.5 4'),
  ],
  cockroach: () => [
    path('M12 7.5C15.5 7.5 17 10.5 17 13.5C17 17.5 15 21 12 21C9 21 7 17.5 7 13.5C7 10.5 8.5 7.5 12 7.5Z'),
    path('M8.64 8.84C9 6 10.5 5 12 5C13.5 5 15 6 15.36 8.84'),
    path('M12 11.5L12 21'),
    path('M7.36 11.05L4 9.5L3 6.5M7 14.5L3 15M7.9 17.85L5 19.5L4.5 21.5'),
    path('M16.64 11.05L20 9.5L21 6.5M17 14.5L21 15M16.1 17.85L19 19.5L19.5 21.5'),
    path('M10.5 5.3C9 2.5 6 2 4 3M13.5 5.3C15 2.5 18 2 20 3'),
  ],
  fly: (p) => [
    round(12, 7.5, 3, p),
    path('M12 10.5C14 10.5 14.8 12 14.8 14C14.8 17 13.5 20.5 12 20.5C10.5 20.5 9.2 17 9.2 14C9.2 12 10 10.5 12 10.5Z'),
    path('M9.4 12.5C5.5 14 3 18 4 20.5C7 21.5 9.5 18 9.61 17.1'),
    path('M14.6 12.5C18.5 14 21 18 20 20.5C17 21.5 14.5 18 14.39 17.1'),
    path('M9.1 6.75L6.5 5.5L5.5 3.5M14.9 6.75L17.5 5.5L18.5 3.5'),
    path('M9.6 11.9L5.5 10L4 11.5M14.4 11.9L18.5 10L20 11.5'),
    path('M9.3 15.5L14.7 15.5'),
  ],
  flea: () => [
    path(
      'M9 6.5C10.5 4 15.5 3 18.5 5.5C21.5 8 21 12.5 18 13.5C15 14.5 10.5 13 9 11.5C6.5 12.5 4 11.5 4 9C4 6.5 6.5 5 9 6.5Z',
    ),
    dot(6.5, 9),
    path('M13.2 4.1C12.2 6.5 12.1 10.5 12.9 13.4M17 4.6C16.2 7.5 16 11 16.5 13.8'),
    path('M5.13 11.31L3.5 15L4.5 16.5'),
    path('M10.5 12.5L9 16L10.5 18.5'),
    path('M14.54 13.74L21 16.5L15.5 19.5L18.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cocoon: P(5, ['sway'], swing(ALL, [12, 3.5], 8)),
  'stag-beetle': P(7, ['snap'], swing(3, [9.8, 8.5], 10), swing(4, [14.2, 8.5], -10)),
  'rhino-beetle': P(4, ['butt'], swing([1, 2], [9.5, 16], 8)),
  firefly: P(8, ['glow'], pop(6, [12, 19.5], 0.15)),
  'cricket-insect': P(6, ['chirp'], rattle(2, [16, 5], 0.9)),
  cockroach: P(6, ['skitter'], swing(5, [12, 5.5], 8), rattle([3, 4], [12, 14.5], 0.8)),
  fly: P(7, ['buzz'], swing(2, [9.4, 12.5], 14), swing(3, [14.6, 12.5], -14)),
  flea: P(6, ['jump'], lift(ALL, [12.25, 11.78], 1.5)),
}
