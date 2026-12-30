// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cockatiel: 'animals',
  'canary-bird': 'animals',
  tortoise: 'animals',
  iguana: 'animals',
  gecko: 'animals',
  chameleon: 'animals',
  python: 'animals',
  'betta-fish': 'animals',
  pony: 'animals',
  'cattle-head': 'animals',
}

export const recipes: Record<string, Recipe> = {
  cockatiel: (p) => [
    path('M9 11C9 7.8 10.5 5.5 13 5.5C15 5.5 16.5 7 16.5 9V12C16.5 15 15 17 12.5 17H10.5C9.3 15 9 13 9 11Z'),
    path('M16.38 8.03C18.8 8.2 20 10 18.8 12.5C18.5 11.3 17.8 11 16.5 11'),
    path('M11.5 5.8C11 4 9 3 6.5 4M13.5 5.5C13.5 3.8 12.5 2.8 10.5 2.5'),
    dot(14, 8.5),
    round(13, 12.5, 1.5, p),
    path('M2.5 17H21.5M10.5 17L7.5 21.5H10L13 17'),
  ],
  'canary-bird': () => [
    path(
      'M14 5C16.5 5 18 6.5 18 9C18 13 15.5 15.5 11.5 15.5C10 15.5 8.8 15.1 8 14.5L3.5 17L5.5 11.5C8 11 9.5 10 10.5 8C11.2 6.1 12.4 5 14 5Z',
    ),
    path('M17.5 7L21 8.5L18 10Z'),
    dot(14.5, 8),
    path('M9.5 12C11 13.5 14 13 14.5 10.5'),
    path('M11 15.5L11 19'),
    path('M5 19L19 19'),
  ],
  tortoise: () => [
    path('M3 15C3 9 6 5.5 10 5.5S17 9 17 15Z'),
    path('M16.81 12.53C17.5 10.5 18.5 9.5 19.5 9.5C20.8 9.5 21.5 10.5 21.5 11.7C21.5 13.3 20 14 17 15'),
    path('M5.5 15L5.5 18.5'),
    path('M14.5 15L14.5 18.5'),
    path('M7 15L8 11L12 11L13 15'),
    path('M8 11L6 8.5M12 11L14 8.5'),
  ],
  iguana: () => [
    path(
      'M2.5 18.5C3.5 14.5 4.5 10 8.5 9L10 6.5L11.5 8.5L13 6L14.5 8C15.5 6.3 16.5 5.5 17.5 5.5L20.5 7C21.5 8 21 9.7 19.5 10L18 10C18 13 16 13.5 15.5 12C13 13.3 9.5 12.5 7.5 13.5C5.5 14.5 4 16 2.5 18.5Z',
    ),
    path('M10.51 12.91L10 16.5'),
    path('M14.5 12.3L15 16.5'),
    path('M7.5 16.5L21 16.5'),
    dot(18, 8),
  ],
  gecko: () => [
    path(
      'M12 2.5C14 2.5 15.2 4 14.5 6C14 7.2 14.5 8.5 14.5 11C14.5 14 12.5 15.5 12.8 18C13 20 15.5 20.5 17 19C15.8 22 11.5 22 10.8 18.5C10.3 16 9.5 14 9.5 11C9.5 8.5 10 7.2 9.5 6C8.8 4 10 2.5 12 2.5Z',
    ),
    path('M9.6 9H6.5L5 6M14.4 9H17.5L19 6M9.6 12.5H6.5L5.5 16.5M14.4 12.5H17.5L19 15.5'),
    dot(5, 5.5),
    dot(19, 5.5),
    dot(5.5, 17),
    dot(19, 16),
  ],
  chameleon: (p) => [
    path(
      'M9 16C8.5 10.5 11 7 15 7C16 5 17.5 4.5 19 5L21.5 11C21.5 13 19 13.5 16.5 13.5C15.5 15.5 14 16 12 16H7C4.5 16 3 14.5 3 12.5S4.5 9.5 6 9.5S8.5 10.8 8 12C7.5 13.2 6 13.2 5.8 12.3',
    ),
    round(18, 9, 1.5, p),
    path('M10.5 16L10.5 19'),
    path('M15.14 15.19L15.5 19'),
    path('M2.5 19L21.5 19'),
  ],
  python: (p) => [
    rect(3, 16.5, 17, 4, R(2, p, 2)),
    rect(5, 12.5, 13, 4, R(2, p, 2)),
    path(
      'M8.5 12.5C8.5 9.5 12.5 10 12.5 7.5L12.5 6.5C12.5 4.5 14 3.5 16 3.5C18 3.5 19.5 5 19.5 6C19.5 7 18 8 16 8C16 10.5 13 10.5 13 12.5',
    ),
    dot(16, 5.5),
    path('M19.5 6L21.5 6'),
  ],
  'betta-fish': () => [
    path('M8.5 12C10 9.5 12.5 8.8 15 9C18 9.5 20 11 21 12C19.5 14 17 15 14.5 15C12 15 10 14 8.5 12Z'),
    path('M8.5 12C6.5 8 5 5.5 2.5 5.5C4 8 3 10 3.5 12C3 14 4 16 2.5 18.5C5 18.5 7 16 8.5 12Z'),
    path('M11.5 9.5C11 6 13 3.5 18 3.5C16.5 5.5 17 7.5 17.68 9.78'),
    path('M12 14.7C12 17 11.5 19.5 9.5 20.5C13 21.5 16.5 19 16.5 14.8'),
    dot(17, 11.5),
  ],
  pony: () => [
    path(
      'M6 11C8.5 10 11 10.5 13 10C13.5 7 15 5 17 4.5L18 3L19 5C20.5 6 21.5 8.5 21.5 9.5C21 11 19.5 11 18.5 9.5C17.5 10.5 17.5 12.5 17 14V20H14.8V15.5H9V20H6.8V15C5.5 14 5.3 12.3 6 11Z',
    ),
    path('M6 11C3 11 2.5 14.5 3 17.5'),
    path('M13 10C11.5 9 12 6.5 14 6.5C13.8 5 15.5 4 17 4.5'),
    dot(18.5, 7),
  ],
  'cattle-head': (p) => [
    path('M7 9C8 7.3 10 7 12 7S16 7.3 17 9L16 14.5H8Z'),
    rect(7, 14, 10, 6.5, R(3, p, 3.25)),
    path('M8 8C5 8 3.5 6 4 3C5.5 5 7.5 5.5 9.5 7.3'),
    path('M16 8C19 8 20.5 6 20 3C18.5 5 16.5 5.5 14.5 7.3'),
    path('M7.3 11C5.5 10.3 3.5 10.5 2.5 12C4 13.8 6 13.8 7.7 12.8'),
    path('M16.7 11C18.5 10.3 20.5 10.5 21.5 12C20 13.8 18 13.8 16.3 12.8'),
    dot(10, 17),
    dot(14, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cockatiel: P(6, ['bob'], lift(ALL, [12, 21.5], 1)),
  'canary-bird': P(6, ['chirp'], pop(ALL, [12.25, 19], 0.1)),
  tortoise: P(6, ['plod'], lift(ALL, [12.25, 18.5], 1)),
  iguana: P(5, ['bob'], swing([0, 4], [14.5, 10.5], 4)),
  gecko: P(6, ['scurry'], rattle(ALL, [12, 11.85], 0.8)),
  chameleon: P(5, ['sway'], swing([0, 1], [12, 19], 4)),
  python: P(5, ['sway'], swing([2, 3, 4], [10.5, 12.5], 5)),
  'betta-fish': P(5, ['swim'], swing(1, [8.5, 12], 8)),
  pony: P(4, ['trot'], lift(ALL, [12.17, 20], 1)),
  'cattle-head': P(8, ['nod'], press(ALL, [12, 3], 1)),
}
