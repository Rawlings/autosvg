// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  lizard: 'nature',
  frog: 'nature',
  'mouse-animal': 'nature',
  hedgehog: 'nature',
  squirrel: 'nature',
  fox: 'nature',
  bear: 'nature',
  deer: 'nature',
}

export const recipes: Record<string, Recipe> = {
  lizard: (p) => [
    path(
      'M12 3C14 3.5 15.5 5.5 15 7.5C14.8 8.5 14 9 14 10L14 14C14 17 14 19 15.5 19.5S18.5 19 18 17C20.5 19 19 21.5 16 21.5C12 21.5 10 18 10 14L10 10C10 9 9.2 8.5 9 7.5C8.5 5.5 10 3.5 12 3Z',
    ),
    pline(
      [
        [10, 11],
        [7, 11],
        [5.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 11],
        [17, 11],
        [18.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [10, 14],
        [7, 14],
        [5.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14, 14],
        [17, 14],
        [18.5, 16],
      ],
      [0, 1, 0],
      p,
    ),
    dot(11, 6),
    dot(13, 6),
  ],
  frog: () => [
    path(
      'M6 10C4 8 4.5 4.5 7.5 4.5S10.5 6.5 10.5 7.5L13.5 7.5C13.5 6.5 13.5 4.5 16.5 4.5S20 8 18 10C20 11.5 21 13 21 14.5C21 18 17 19.5 12 19.5S3 18 3 14.5C3 13 4 11.5 6 10Z',
    ),
    dot(7.5, 7.5),
    dot(16.5, 7.5),
    path('M7 13.5Q12 17 17 13.5'),
  ],
  'mouse-animal': () => [
    path('M21.5 16C21 13.5 17 10 12.5 10C8.5 10 6 13 6 17.5H19.5C21 17.5 21.7 17 21.5 16z'),
    path('M10.97 10.16C10 7.5 11.5 5.5 14 5.5S17.5 8 16.5 11'),
    dot(17.5, 14.5),
    path('M6 17.5C3.5 17.8 2.5 16 2.8 14C3 12 5 11 5 9S3.5 6.5 2.5 7.5'),
    path('M10 17.5L9.5 19.5'),
    path('M16 17.5L16.5 19.5'),
  ],
  hedgehog: () => [
    path(
      'M5.1 17.7L2.6 16.7L5.2 14.2L3.3 12L6.5 11.1L5.3 8L8.6 8.8L8.5 5.4L11.3 7.7L12.1 4.5L14 8.1L15.8 5.5L16.5 9.8',
    ),
    path('M16.5 9.8C17.5 11.5 19 14 21.5 15.5C21.5 17.5 19.5 18 17.5 18L8 18C6.8 18 6 17.9 5.1 17.7'),
    path('M16.5 9.8C14 11 12.5 14.5 13.5 18'),
    dot(17.5, 14.5),
    path('M8 18L8 20'),
    path('M16 18L16 20'),
  ],
  squirrel: () => [
    path('M10 20C3 20 2 14 4.5 11C6 9 6 7 5 6C7 3 11.5 3.5 11.5 8C11.5 11 9 12 9 15C9 17.5 10 18.5 10 20Z'),
    path(
      'M9.07 16.12C11 13 12.5 12 14 11.5C13 9 14 6.5 16.5 6.5C17.5 6.5 19 8 21 9.5C20 11 19 11.5 18 11.5C19.5 14 19 17 17 18.5L17 20L10 20',
    ),
    path('M15 6.84L15 4.5L17.2 6.6'),
    dot(17, 9),
  ],
  fox: () => [
    path('M4.5 3.5L9.5 8Q12 7 14.5 8L19.5 3.5L20 11L21.5 14.5C17.5 16 14 18 12 21C10 18 6.5 16 2.5 14.5L4 11Z'),
    path('M2.5 14.5C7 13 10.5 15.5 12 19C13.5 15.5 17 13 21.5 14.5'),
    dot(9, 11.5),
    dot(15, 11.5),
  ],
  bear: (p) => [
    round(12, 13.5, 7.5, p),
    path('M6 9C3.5 8 3.5 4 6.5 4S9.5 5.5 9.5 6.4'),
    path('M18 9C20.5 8 20.5 4 17.5 4S14.5 5.5 14.5 6.4'),
    round(12, 16, 3, p),
    dot(9, 11),
    dot(15, 11),
    dot(12, 15),
  ],
  deer: () => [
    path(
      'M8.5 11.5C8.2 10 10 9.5 12 9.5C14 9.5 15.8 10 15.5 11.5L14 19.5C13.7 21 13 21.5 12 21.5C11 21.5 10.3 21 10 19.5z',
    ),
    path('M8.52 11.59L4 10.5C4.5 13 7 14 8.88 13.52'),
    path('M15.48 11.59L20 10.5C19.5 13 17 14 15.12 13.52'),
    path('M10.52 9.61C9.5 6 5.5 7.5 4.5 2.5M7.5 6.6C7.8 5 8.5 4 8.5 2.5'),
    path('M13.48 9.61C14.5 6 18.5 7.5 19.5 2.5M16.5 6.6C16.2 5 15.5 4 15.5 2.5'),
    dot(11, 13.5),
    dot(13, 13.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  lizard: P(7, ['scurry'], rattle(ALL, [12.38, 12.25], 0.8)),
  frog: P(4, ['hop'], lift(ALL, [12, 19.5], 1.5)),
  'mouse-animal': P(6, ['scurry'], rattle(ALL, [12.02, 19.5], 0.8)),
  hedgehog: P(6, ['curl'], press(ALL, [12.05, 20], 1)),
  squirrel: P(4, ['twitch'], swing(0, [10, 20], -8)),
  fox: P(4, ['tilt'], swing(ALL, [12, 12.25], 8)),
  bear: P(7, ['tilt'], swing(ALL, [12, 12.5], 8)),
  deer: P(7, ['graze'], swing(ALL, [12, 21.5], 6)),
}
