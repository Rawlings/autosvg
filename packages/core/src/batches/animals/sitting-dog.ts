// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sitting-dog': 'animals',
  'sleeping-cat': 'animals',
  puppy: 'animals',
  kitten: 'animals',
  dachshund: 'animals',
  poodle: 'animals',
  bulldog: 'animals',
  ferret: 'animals',
  gerbil: 'animals',
  chinchilla: 'animals',
}

export const recipes: Record<string, Recipe> = {
  'sitting-dog': () => [
    path(
      'M8 21L8 13C8 11.5 7 11 5.5 11S3.5 10 3.5 8.5L7.5 7C8 4.5 9.5 3.5 11.5 3.5S14.5 5 14.5 7L14.5 9C17.5 11 19.5 14 19.5 17.5L19.5 21Z',
    ),
    path('M12.62 3.68C14.5 5.5 14.7 8 13.3 10'),
    path('M13 21C12.5 17.5 14.5 15 17 15'),
    path('M19.5 18.5C21.3 18.5 21.5 16.5 21.5 15'),
    dot(9, 8),
  ],
  'sleeping-cat': () => [
    path(
      'M3 14L3 5.5L6 8L9 8L12 5.5L12 9.3C16.5 7.3 21 9.8 21 14C21 17 17.5 18.5 12.5 18.5L8 18.5C5 18.5 3 16.7 3 14Z',
    ),
    path('M5 12C5.5 12.8 6.5 12.8 7 12'),
    path('M9 12C9.5 12.8 10.5 12.8 11 12'),
    path('M20.63 15.57C17.5 16.5 13.5 16.5 11 15'),
  ],
  puppy: () => [
    path('M7 8.5C7 2 17 2 17 8.5L17 15.5C17 22.5 7 22.5 7 15.5Z'),
    path('M7.59 6.05C4 5.5 2.5 9.5 3.5 13.5L7 12.5'),
    path('M16.41 6.05C20 5.5 21.5 9.5 20.5 13.5L17 12.5'),
    dot(10, 10.5),
    dot(14, 10.5),
    path('M10.5 14L13.5 14L12 15.5Z'),
  ],
  kitten: (p) => [
    poly(
      [
        [5.5, 9.5],
        [4.5, 2.5],
        [8.5, 5],
        [11.5, 5],
        [15.5, 2.5],
        [14.5, 9.5],
        [13, 13],
        [10, 14.5],
        [7, 13],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7.6 13.3C5.5 15.5 5 18.5 5 20.5L15 20.5C15 18.5 14.5 15.5 12.4 13.3'),
    path('M15 20.5C18 20.5 19.5 18.5 18.5 16'),
    dot(8, 9),
    dot(12, 9),
  ],
  dachshund: () => [
    path(
      'M2.5 8.5L6 7C7 4.5 10.5 4.5 11 7C11.5 9 12 10 13.5 10L18 10C20 10 21.5 11.2 21.5 13S20 16 18 16L10 16C8 16 7 14 7 10.5L3 10.5Z',
    ),
    path('M9.81 5.38C11 7 11.3 9 10 11'),
    path('M9.5 16L9.5 19'),
    path('M18 16L18 19'),
    path('M21.5 13L21.5 8'),
    dot(7, 8),
  ],
  poodle: (p) => [
    round(7.5, 6, 3, p),
    path('M5.5 8.3L3 10.5C3 11.5 4 12 5 12L9 12L9 14'),
    round(13.5, 14, 4.5, p),
    path('M10.5 17.42L10.5 21.5'),
    path('M16.5 17.42L16.5 21.5'),
    path('M18 14L19.5 10'),
    round(19.5, 8, 2, p),
    dot(7, 9.5),
  ],
  bulldog: () => [
    path('M3.5 10c0-4 4-6 8.5-6s8.5 2 8.5 6v5c0 4-3 6-8.5 6s-8.5-2-8.5-6z'),
    path('M6 5.5L3.5 4C2.5 6.5 2.5 8.5 3.5 10'),
    path('M18 5.5L20.5 4C21.5 6.5 21.5 8.5 20.5 10'),
    path('M7.5 17C7.5 13 12 13 12 15.5C12 13 16.5 13 16.5 17'),
    dot(8.5, 9.5),
    dot(15.5, 9.5),
    path('M10.5 11.5L13.5 11.5'),
  ],
  ferret: () => [
    path(
      'M2.5 12C4 10.5 4.5 8 7.5 8C10 8 10 10 12.5 10.5C13.5 10.7 14.5 10.7 15.5 10.5C18.5 10 20 11.5 20 13.5L20 15.5L9 15.5C6.5 15.5 6 13 2.5 14Z',
    ),
    path('M6 8.3C5.5 5.3 9 4.8 9.26 8.48'),
    path('M9.5 15.5L9.5 18.5'),
    path('M17.5 15.5L17.5 18.5'),
    path('M19.4 11.58C21 11 21.5 9.7 21 7'),
    dot(6.5, 11.5),
  ],
  gerbil: (p) => [
    path(
      'M3.5 13C3.5 10 5.5 8 8.5 8C10 8 11.2 8.3 12.5 9C15.3 10.5 17.5 11.7 17.5 14.5C17.5 17.2 15.5 18.7 13 18.7L8.5 18.7L7.5 14.7C5 14.7 3.5 14.5 3.5 13Z',
    ),
    round(10, 6, 2, p),
    dot(6.5, 11.5),
    path('M16.65 17.12C19.5 17.5 21 15 20 11.5S19.5 7 20 5.5'),
    round(20, 4.5, 1, p),
    path('M9.5 18.7L9.5 20.5'),
  ],
  chinchilla: () => [
    path('M8.29 7.25C5 10 2.5 8 3 5.5S8.5 1.5 10.5 6'),
    path('M15.71 7.25C19 10 21.5 8 21 5.5S15.5 1.5 13.5 6'),
    path(
      'M10.5 6C11.5 5.7 12.5 5.7 13.5 6C16.5 7 19 10.5 19 14.5C19 18.5 16 21 12 21S5 18.5 5 14.5C5 10.5 7.5 7 10.5 6Z',
    ),
    dot(9.5, 12.5),
    dot(14.5, 12.5),
    path('M11 15.5L13 15.5L12 16.5Z'),
    path('M3 16L5.15 16'),
    path('M18.85 16L21 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sitting-dog': P(5, ['wag'], swing(3, [19.5, 18.5], 20)),
  'sleeping-cat': P(4, ['breathe'], pop(ALL, [12, 18.5], 0.06)),
  puppy: P(6, ['tilt'], swing(ALL, [12, 20.75], 8)),
  kitten: P(5, ['tilt'], swing([0, 3, 4], [10, 14.5], 8)),
  dachshund: P(6, ['wag'], swing(4, [21.5, 13], 20)),
  poodle: P(8, ['prance'], lift(ALL, [12.25, 21.5], 1)),
  bulldog: P(7, ['huff'], press(ALL, [12, 21], 1)),
  ferret: P(6, ['slink'], rattle(ALL, [11.84, 12.19], 0.9)),
  gerbil: P(6, ['scurry'], rattle(ALL, [12.25, 12], 1)),
  chinchilla: P(8, ['twitch'], swing([0, 1], [12, 12], 6)),
}
