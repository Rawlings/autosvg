// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  beaver: 'animals',
  meerkat: 'animals',
  mole: 'animals',
  porcupine: 'animals',
  armadillo: 'animals',
  anteater: 'animals',
  pangolin: 'animals',
  aardvark: 'animals',
  sloth: 'animals',
}

export const recipes: Record<string, Recipe> = {
  beaver: (p) => [
    path(
      'M6 7.5C5 6 5 3.5 7 3.5S9.5 4.5 9.8 5Q12 4.3 14.2 5C14.5 4.5 15 3.5 17 3.5S19 6 18 7.5C19.2 9.3 19.8 11.3 19.8 13.5C19.8 17 16.8 18.5 12 18.5S4.2 17 4.2 13.5C4.2 11.3 4.8 9.3 6 7.5Z',
    ),
    dot(9, 10),
    dot(15, 10),
    path('M9.5 12.5L14.5 12.5L12 15Z'),
    rect(9.5, 16.5, 5, 4.5, R(1, p, 2.25)),
    path('M12 16.5L12 21'),
  ],
  meerkat: () => [
    path(
      'M10 6.5C10 4 11.5 3 13.5 3S16.5 4 17 5.5L21 7L20 9L16 9.5C16.5 12.5 17.5 14.5 17.5 17.5S16 21.5 13 21.5S8.5 20.5 8.5 17C8.5 13 10 10 10 6.5Z',
    ),
    dot(14, 6),
    path('M15 11.5L12 14.5L14.5 15.5'),
    path('M8.5 18C6 18 4.5 19.5 3.5 21.5'),
    path('M10.26 21.5L20 21.5'),
  ],
  mole: (p) => [
    path('M6.5 17.12L6.5 10.5C6.5 6.5 9 3.5 12 3.5S17.5 6.5 17.5 10.5L17.5 17.24'),
    dot(9.5, 9),
    dot(14.5, 9),
    round(12, 12, 2, p),
    path('M2.5 21C3.5 18.5 5.5 17 7.5 17C9 17 10 17.8 11.5 17.8S14 17 15.5 17C18.5 17 20.5 18.5 21.5 21Z'),
    path('M6.5 12.5L3.5 12M17.5 12.5L20.5 12'),
  ],
  porcupine: () => [
    path(
      'M7 17.5C7 13.5 9.5 11 13 11C15 11 16 12.8 17.5 13.3C19.5 13.8 20.5 15 21.5 17.5L18 19L8.5 19C7.5 19 7 18.5 7 17.5Z',
    ),
    path('M13 11L10 3.5M11 11.5L5.5 5M9 13L2.5 8.5M7.5 15L2.5 13.5M7 18L2.5 19M15.5 12L15 5'),
    dot(18, 16),
    path('M10 19L10 21.5M16 19L16 21.5'),
  ],
  armadillo: () => [
    path('M5 15.5C5 8.5 8.5 5 12.5 5S19 8.5 19.5 11.5L21.5 16L18 15.5L17 15.5Z'),
    path('M9.5 7C9 9.5 9 12.5 9.5 15.5M13 5.3C13.5 8.5 13.5 12.5 13 15.5'),
    path('M5 15.5C4 15.5 3 16 2.5 17.5'),
    dot(18, 12.5),
    path('M7.5 15.5L7.5 19M15 15.5L15 19'),
    path('M17.84 7.74L18.5 5L20.3 8.8'),
  ],
  anteater: () => [
    path(
      'M7.5 16C4 16 2.5 13 2.5 10C2.5 8 3.5 6 5.5 5C5.5 8 7.5 9 10.5 9L12.5 9C15 9 17 10 18 12L21.5 18.5L20 19L16.5 15C16 16 15.5 17 14.5 17.5L14.5 20L12 20L12 17.5C11 17.8 9.5 17.8 8.5 17.5L8.5 20L6.5 20Z',
    ),
    dot(15.5, 12),
    path('M5 9.5C5.5 12 7 13.5 9.5 14'),
  ],
  pangolin: () => [
    path(
      'M2.5 17C6 15.5 4 5 12.5 5C17 5 19 8.5 19.5 12L21.5 15.5L17.5 16L16 13.5C13 15 9 15.5 6.5 14.5C5.5 16.3 4 17 2.5 17Z',
    ),
    path('M7.5 9.5L9 11.5L10.5 9.5L12 11.5L13.5 9.5L15 11.5L16.5 9.5'),
    path('M10.43 5.24L12 7.5L13.56 5.07M10 16.5L10 18.5M14 16L14 19'),
    dot(18, 12),
  ],
  aardvark: () => [
    path(
      'M3 15C3 11 6 8.5 10 8.5C12.5 8.5 13.5 9.5 15 10L16.5 9.5L21 18L19 19L16 14.5C15 15.5 14.5 15.7 14 16L14 21L11.5 21L11.5 18L7.5 18L7.5 21L5 21L5 17C4 16.5 3 16 3 15Z',
    ),
    path('M16.5 9.5C15 7 15 4.5 16.5 3.5C18 4.7 18.3 7.2 17.82 9.58'),
    path('M17.18 10.78C17.7 8.5 19.5 6.5 21.5 6.5C21.5 8.5 20.7 10.5 18.9 11.8'),
    dot(17, 12.5),
    path('M3 15L2.5 20'),
  ],
  sloth: (p) => [
    path('M2.5 5.5L21.5 5.5'),
    path('M7 11.17L7 5C7 3 9.8 3 9.8 5M12.5 11L12.5 5C12.5 3 15.3 3 15.3 5'),
    path('M7 11C4.5 12 3.5 14 4.2 16.5C5 19.3 8 21 11 21C13.5 21 15 20 16.06 17.98'),
    round(16.5, 14, 4, p),
    path('M13.8 14.5L15.6 12.7M19.2 14.5L17.4 12.7'),
    dot(16.5, 16),
  ],
}

export const poses: Record<string, PoseSpec> = {
  beaver: P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  meerkat: P(5, ['swing'], swing([0, 1, 2], [13, 21.5], 6)),
  mole: P(6, ['lift'], lift([0, 1, 2, 3], [12, 10.37], 2)),
  porcupine: P(4, ['rattle'], rattle(1, [9, 11.25], 0.8)),
  armadillo: P(6, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  anteater: P(3, ['swing'], swing(ALL, [12, 20], 5)),
  pangolin: P(4, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  aardvark: P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  sloth: P(6, ['swing'], swing(ALL, [12, 5.5], 8)),
}
