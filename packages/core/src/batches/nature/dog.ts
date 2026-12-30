// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  dog: 'nature',
  cat: 'nature',
  rabbit: 'nature',
  hamster: 'nature',
  'guinea-pig': 'nature',
  parrot: 'nature',
  canary: 'nature',
  goldfish: 'nature',
  turtle: 'nature',
  snake: 'nature',
}

export const recipes: Record<string, Recipe> = {
  dog: () => [
    path(
      'M8 6.5C10.5 4.5 13.5 4.5 16 6.5C17 8.5 17.5 10.5 17.5 13.5C17.5 17.5 15 20 12 20S6.5 17.5 6.5 13.5C6.5 10.5 7 8.5 8 6.5z',
    ),
    path('M8 6.5C5.5 6 3 9.5 3.5 13C4 15 5.5 14.5 6.59 11.48'),
    path('M16 6.5C18.5 6 21 9.5 20.5 13C20 15 18.5 14.5 17.41 11.48'),
    path('M10.5 15h3L12 16.5z'),
    dot(9.5, 11.5),
    dot(14.5, 11.5),
  ],
  cat: () => [
    path('M5 4L9.5 7Q12 6.3 14.5 7L19 4V13C19 17.5 16 20 12 20S5 17.5 5 13z'),
    dot(9, 12),
    dot(15, 12),
    path('M11 15.5h2L12 16.5z'),
    path('M2.5 14L6.5 14.8'),
    path('M21.5 14L17.5 14.8'),
  ],
  rabbit: (p) => [
    round(12, 15.5, 5.5, p),
    path('M9.5 10.6C7 8 6.5 3 8.5 3S11.5 7 11.3 10'),
    path('M14.5 10.6C17 8 17.5 3 15.5 3S12.5 7 12.7 10'),
    dot(10, 14.5),
    dot(14, 14.5),
    path('M11 17.5l1 .8 1-.8'),
  ],
  hamster: () => [
    path(
      'M7 6.5C9.5 4.5 14.5 4.5 17 6.5C18 8 18 9.5 18 11C20 12.5 21 14 21 15.5C21 18.5 17 20 12 20S3 18.5 3 15.5C3 14 4 12.5 6 11C6 9.5 6 8 7 6.5Z',
    ),
    path('M7 6.5C5 6 5 3 7.5 3S10 4.5 9.53 5.3'),
    path('M17 6.5C19 6 19 3 16.5 3S14 4.5 14.47 5.3'),
    dot(9.5, 10.5),
    dot(14.5, 10.5),
    path('M10.5 13.5L13.5 13.5L12 15Z'),
    path('M11 16.5L11 18L13 18L13 16.5'),
  ],
  'guinea-pig': () => [
    path('M3 13.5C3 8.5 6.5 6 11 6C15 6 17 7 19 9L21 11.5C21.5 13.5 20 15.5 17 16L7 16C4.5 16 3 15 3 13.5Z'),
    path('M14.53 6.36C12.5 7 12.5 10 15.5 10'),
    dot(17.5, 11),
    path('M7 16L7 18'),
    path('M16 16L16 18'),
  ],
  parrot: () => [
    path('M8 8C8 4.5 10.5 3 13 3S17.5 5 17.5 8L17.5 11C17.5 15 14.5 17 10 17L4 21C5 17 8 14 8 8Z'),
    path('M17.2 6.1C20 6.5 20.5 9 19 10.5L17.5 9.5'),
    path('M9.5 10C12 10 14 12 13 15'),
    dot(14, 7),
    path('M12 16.86L12 20.5'),
  ],
  canary: () => [
    path(
      'M6 8C6.5 5.5 8.5 4 11 4C13.5 4 15.5 6 15.5 8.5C15.8 11 18 14 21.5 19L18.5 20L14.5 15.5C13.5 16.2 12 16.5 11 16.5C7.5 16.5 6 13 6 8Z',
    ),
    path('M6.11 7.53L2.5 9L6.2 10.5'),
    path('M9.5 10.5C12 10 14.2 11.2 15 13.8C12.5 14.5 10.3 13.2 9.5 10.5Z'),
    dot(10, 7.5),
    path('M9.5 16.3L9.5 19.5M12.5 16.3L12.5 19.5'),
    path('M4 19.5L15 19.5'),
  ],
  goldfish: () => [
    path('M3.5 12C5.5 8 8 7 10.5 7S15 9.5 15.5 12C15 14.5 13 17 10.5 17S5.5 16 3.5 12Z'),
    path('M15.5 12C17 8.5 19 6 21 5C20.5 8 19.5 10 18.5 12C19.5 14 20.5 16 21 19C19 18 17 15.5 15.5 12Z'),
    path('M8.07 7.39C9 4.5 12 4 14 5C12.5 6 12 7 12.61 7.62'),
    dot(7, 11),
  ],
  turtle: () => [
    path('M3 15C3.5 9 6.5 6 10 6S16 9 16.5 15Z'),
    path('M6.5 12L10 10L13.3 12M6.5 12L6.5 15M13.3 12L13.3 15M10 6L10 10'),
    path(
      'M15.45 10.2C16.5 9.5 15.7 5.3 18.5 5.3S21.5 7.5 20.7 9.3C20.1 10.7 18.9 10.3 18.4 11.3C17.9 12.5 18 15 16 15',
    ),
    dot(18.5, 8),
    path('M5.3 15L4.5 18.3L7.3 18.3L8.3 15M11.3 15L12.3 18.3L15.1 18.3L14.3 15'),
    path('M3.19 13.48L3 15'),
  ],
  snake: (p) => [
    path('M3 18C4.5 15.5 6.5 15.5 8.5 18S13 20.5 15 18C17 15 11.5 13 11.5 9L11.5 8.5'),
    path('M11.5 8.5C11.5 5.5 13 4 15.5 4S19 5.5 19 6.5S17.5 9 15.5 9C14 9 13 9.5 11.74 10.42'),
    pline(
      [
        [19, 6.5],
        [20.5, 6.5],
        [21.5, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M20.5 6.5L21.5 7.5'),
    dot(15, 6),
  ],
}

export const poses: Record<string, PoseSpec> = {
  dog: P(6, ['tilt'], swing(ALL, [12, 12.5], 8)),
  cat: P(6, ['tilt'], swing(ALL, [12, 12], 8)),
  rabbit: P(6, ['twitch'], swing(1, [9.5, 10.5], -12), swing(2, [14.5, 10.5], 12)),
  hamster: P(7, ['nibble'], press(ALL, [12, 20], 0.8)),
  'guinea-pig': P(5, ['scurry'], rattle(ALL, [12.05, 18], 0.8)),
  parrot: P(5, ['bob'], swing(ALL, [11.91, 21], 8)),
  canary: P(6, ['chirp'], swing([0, 1, 2, 3, 4], [12, 19], -8)),
  goldfish: P(4, ['swim'], swing(1, [15.5, 12], 14)),
  turtle: P(6, ['peek'], press([2, 3], [15.45, 10.15], 1)),
  snake: P(5, ['slither'], rattle(ALL, [12.25, 11.94], 0.8)),
}
