// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  peas: 'food',
  asparagus: 'food',
  radish: 'food',
  beetroot: 'food',
  leek: 'food',
  bread: 'food',
  baguette: 'food',
  croissant: 'food',
  pretzel: 'food',
  bagel: 'food',
}

export const recipes: Record<string, Recipe> = {
  peas: (p) => [
    path('M3 10C5 17.5 10 20.5 13 20.5C18 20.5 21 15 21 7C15 10 9 11 3 10Z'),
    round(8, 14.5, 2, p),
    round(13, 15, 2.5, p),
    round(17.5, 12, 1.5, p),
    path('M21 7L20 4'),
  ],
  asparagus: () => [
    path('M9 21V8C9 6 10.5 4.5 12 3C13.5 4.5 15 6 15 8V21'),
    path('M9 10L12 13L15 10'),
    path('M9 15L12 18L15 15'),
  ],
  radish: () => [
    path('M12 9C7.5 9 5.5 11 5.5 13.5C5.5 17 10 18 12 21C14 18 18.5 17 18.5 13.5C18.5 11 16.5 9 12 9z'),
    path('M11 9C7.5 7.5 6.5 5 7 3C10 3.5 12 6 11 9z'),
    path('M13 9C16.5 7.5 17.5 5 17 3C14 3.5 12 6 13 9z'),
  ],
  beetroot: () => [
    path(
      'M12 9.5C16.5 9.5 19.5 11.3 19.5 13.8C19.5 16.5 15.5 18 12 19.2C8.5 18 4.5 16.5 4.5 13.8C4.5 11.3 7.5 9.5 12 9.5Z',
    ),
    path('M12 19.2C12 20.5 13 21.4 15 21.4'),
    path('M11 9.5C11 8 10.2 6.8 9 6C6 6.8 3.8 5.2 4 3C7 2.5 9.5 3.7 9 6'),
    path('M13 9.5C13 7.8 13.8 6.5 15 5.8C14.8 3.5 17 2.2 20 2.6C20 5.3 17.8 6.8 15 5.8'),
  ],
  leek: () => [
    path(
      'M9.5 13V18C9.5 20 10.5 21 12 21S14.5 20 14.5 18V13C14.5 10 16 7 20 5.5C17 4 13.5 5 12 8C10.5 5 7 4 4 5.5C8 7 9.5 10 9.5 13z',
    ),
    path('M12 15L12 8C12 6 12.5 4 14 3'),
    path('M9.5 15L14.5 15'),
  ],
  bread: () => [
    path(
      'M6 20C5 20 4.5 19.5 4.5 18.5V11.5C3.5 11 3 10 3 8.5C3 5.5 6.5 4 12 4S21 5.5 21 8.5C21 10 20.5 11 19.5 11.5V18.5C19.5 19.5 19 20 18 20z',
    ),
  ],
  baguette: () => [
    path('M16.5 3.5C19 2.5 21.5 5 20.5 7.5L9.5 19C7 21.5 4.5 21.5 3.5 20.5S2.5 17 5 14.5z'),
    path('M12.94 6.91L17.09 11.06'),
    path('M8.85 10.82L13.18 15.15'),
  ],
  croissant: () => [
    path(
      'M3.5 19C2.5 16.5 2.8 13.5 4.8 12C4.5 9 6.5 7.3 8.8 7.8C10 4.5 14 4.5 15.2 7.8C17.5 7.3 19.5 9 19.2 12C21.2 13.5 21.5 16.5 20.5 19C18.5 18.5 17 17 16.5 15.5C14 14 10 14 7.5 15.5C7 17 5.5 18.5 3.5 19Z',
    ),
    path('M8.8 7.8L10 14.5'),
    path('M15.2 7.8L14 14.5'),
    path('M4.8 12L7.5 15.5'),
    path('M19.2 12L16.5 15.5'),
  ],
  pretzel: () => [
    path(
      'M12 6.5C13 4.8 14.7 4 16.5 4C19.5 4 21.5 6.5 21.5 10C21.5 15.5 17.5 19.5 12 19.5S2.5 15.5 2.5 10C2.5 6.5 4.5 4 7.5 4C9.3 4 11 4.8 12 6.5z',
    ),
    path('M12 6.5C15 8 15.5 11 12 13C9.5 14.5 7.5 16 6 21'),
    path('M12 6.5C9 8 8.5 11 12 13C14.5 14.5 16.5 16 18 21'),
  ],
  bagel: () => [
    path('M12 4.5C17.5 4.5 21.5 8 21.5 12.2S17.5 19.9 12 19.9S2.5 16.4 2.5 12.2S6.5 4.5 12 4.5Z'),
    path('M8 11.3C8 9.7 9.8 8.7 12 8.7S16 9.7 16 11.3S14.2 13.9 12 13.9S8 12.9 8 11.3Z'),
    path('M5.5 10.5L6.5 9'),
    path('M17.5 9L18.8 10.3'),
    path('M6 15L7.5 16'),
    path('M11.5 17L13.5 17'),
    path('M16.5 16L18 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  peas: P(5, ['bounce'], lift(ALL, [12, 20.5], 1)),
  asparagus: P(3, ['sway'], swing(ALL, [12, 21], 6)),
  radish: P(3, ['bounce'], lift(ALL, [12, 21], 1)),
  beetroot: P(4, ['sway'], swing(ALL, [11.99, 21.4], 7)),
  leek: P(3, ['sway'], swing(ALL, [12, 21], 6)),
  bread: P(1, ['bounce'], lift(ALL, [12, 20], 1)),
  baguette: P(3, ['roll'], swing(ALL, [11.8, 12.2], 8)),
  croissant: P(5, ['rock'], swing(ALL, [12, 12.16], 8)),
  pretzel: P(3, ['rattle'], swing(ALL, [12, 12.5], 8)),
  bagel: P(7, ['spin'], swing(ALL, [12, 12.2], 20)),
}
