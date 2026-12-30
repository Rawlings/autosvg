// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sea-turtle': 'animals',
  'sea-sponge': 'animals',
  'sand-dollar': 'animals',
  kelp: 'animals',
  crocodile: 'animals',
  'komodo-dragon': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'sea-turtle': (p) => [
    path('M12 7.5C15 7.5 17 10 17 13C17 16.5 14.5 19.5 12 19.5C9.5 19.5 7 16.5 7 13C7 10 9 7.5 12 7.5z'),
    path('M10.3 7.8C9.5 6 10 3 12 3C14 3 14.5 6 13.7 7.8'),
    path('M7.7 10.11C5.5 7.5 3.5 7.5 2.5 9C4 9.5 5.5 11.5 7 13'),
    path('M16.3 10.11C18.5 7.5 20.5 7.5 21.5 9C20 9.5 18.5 11.5 17 13'),
    path('M7.9 16.55C6 17 5 18.5 5.5 20.5C7 20 8.5 19 9.39 18.43'),
    path('M16.1 16.55C18 17 19 18.5 18.5 20.5C17 20 15.5 19 14.61 18.43'),
    poly(
      [
        [12, 10.5],
        [14.2, 12],
        [14.2, 14.8],
        [12, 16.3],
        [9.8, 14.8],
        [9.8, 12],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
  ],
  'sea-sponge': () => [
    path('M9 21L8 5.5C8 2.5 14 2.5 14 5.5L13 21'),
    path('M8 5.5C8 8 14 8 14 5.5'),
    path('M8.6 13.5C8.5 11 8 10 3.5 10.5L5 21'),
    path('M3.5 10.5C3.5 12.5 8.3 12.3 8.36 11.02'),
    path('M13.6 13C14.5 11.5 16 11 20.5 11.5L18.5 21'),
    path('M20.5 11.5C20 13.5 14.5 13.5 13.6 13'),
    path('M3 21L21 21'),
  ],
  'sand-dollar': (p) => [
    round(12, 12, 9.5, p),
    path('M12 11C10.5 9 10.5 5.5 12 5.5C13.5 5.5 13.5 9 12 11z'),
    path('M13 11.7C14 9.4 17.3 8.4 17.8 9.8C18.2 11.2 15.4 12.8 13 11.7z'),
    path('M11 11.7C10 9.4 6.7 8.4 6.2 9.8C5.8 11.2 8.6 12.8 11 11.7z'),
    path('M12.7 13C15 12.7 17.2 15.5 16 16.4C14.8 17.3 12.5 15.5 12.7 13z'),
    path('M11.3 13C9 12.7 6.8 15.5 8 16.4C9.2 17.3 11.5 15.5 11.3 13z'),
  ],
  kelp: () => [
    path('M10 21C8 18 13 15.5 11 12C9 8.5 13 6 12 3C16 4.5 16.5 7.5 15 10.5C13.5 13.5 17 17 13.5 21'),
    path('M9.96 17.76C6.5 18 3.5 15 4.5 11C5.5 8 3.5 7 4 4C8 5.5 9 9 8 12C7.3 14 8.5 15.5 10.96 15.76'),
    path('M14.93 14.93C17.5 14.5 20.5 12.5 19.5 9C19 7.5 19.5 6 21 5C17.5 5 15.5 7 15.5 9'),
    path('M5 21L19 21'),
  ],
  crocodile: () => [
    path(
      'M2.5 13C2.5 11.5 3.8 11.2 5.5 10.95L9 10.5C9.5 8 12 8 13 9.5C16 9 18 8.5 19 7C20 5.5 21.5 6.5 21.5 8.5C21.5 14.5 18 17.5 13 17.5L5 17.5C3.5 17.5 2.5 16.5 2.5 15.5Z',
    ),
    path('M2.5 14.3L4 13.3L5.5 14.5L7 13.3L8.5 14.5L10 13.5L14 13.8'),
    dot(11.5, 11.5),
  ],
  'komodo-dragon': (p) => [
    path(
      'M2.5 9.5C3 7 5 6 7.5 6.8C9 7.3 10 7 12 7C15 7 16 9.5 18 10.5C19.5 11.3 21 10.5 21.5 9C22 12.5 19.5 14 17 13.5C15.5 13.2 14.5 14 12 14C10 14 8.5 13 7.5 11.5C5.5 11.5 2 12 2.5 9.5Z',
    ),
    pline(
      [
        [9.59, 13.43],
        [8, 17],
        [5.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [15, 13.7],
        [16.5, 17],
        [19, 17],
      ],
      [0, 1, 0],
      p,
    ),
    dot(5.5, 9),
    path('M3.4 11.26L2.5 15M3 13L4.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sea-turtle': P(7, ['swim'], swing(2, [7, 11], -12), swing(3, [17, 11], 12)),
  'sea-sponge': P(7, ['pulse'], pop(ALL, [12, 21], 0.08)),
  'sand-dollar': P(6, ['spin'], pop(ALL, [12, 12], 0.08)),
  kelp: P(4, ['sway'], swing([0, 1, 2], [12, 21], 5)),
  crocodile: P(3, ['chomp'], swing(ALL, [13, 17.5], 4)),
  'komodo-dragon': P(5, ['flick'], swing(4, [3.5, 11], 14), swing([0, 1, 2, 3], [12, 17], 3)),
}
