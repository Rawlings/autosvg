// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  yak: 'animals',
  bison: 'animals',
  hen: 'animals',
  chick: 'animals',
  quail: 'animals',
  'guinea-fowl': 'animals',
  pheasant: 'animals',
  ostrich: 'animals',
  emu: 'animals',
  sheepdog: 'animals',
}

export const recipes: Record<string, Recipe> = {
  yak: (p) => [
    path('M9 7L15 7C16.1 7 17 7.9 16.8 9L15.5 14L8.5 14L7.2 9C7 7.9 7.9 7 9 7Z'),
    rect(8, 14, 8, 5, R(2.5, p, 2.5)),
    path('M7.9 7.35C4.5 8 2 5.5 4 2.5C4 5 5.5 6 9.5 7M16.1 7.35C19.6 8 22 5.5 20 2.5C20 5 18.5 6 14.5 7'),
    path('M9.5 7L10.3 10L12 8L13.7 10L14.5 7'),
    path(
      'M7.71 10.95C5 12.5 3.5 16 4 21.5L6 18.5L7.5 21M16.3 10.95C19 12.45 20.3 15.95 19.8 21.45L17.8 18.45L16.3 20.95',
    ),
    dot(10.5, 11.5),
    dot(13.5, 11.5),
  ],
  bison: () => [
    path(
      'M2.5 15C2.5 13 3 12 3.5 11C4 7 7 4 10.5 4S15 6 16 7.5L18 7.5C20 8 21 10.5 21 13.5L21 15.5C20.5 17 17.5 17.5 16.5 15.5L14.5 14L13 16L5 16Z',
    ),
    path('M18 7.5C17.5 5.5 18.5 4 20.5 4'),
    path('M12.5 16C14 13.5 14.5 10.5 12.5 8'),
    path('M6 16L6 20.5M11.5 16L11.5 20.5'),
    path('M16.5 17.5L17 20L18.5 18'),
    dot(18, 11.5),
  ],
  hen: () => [
    path(
      'M14 7C14 5 15.2 3.5 17 3.5S20 5 20 7L20 11C20 16 16.5 18.5 12 18.5S3.5 15.5 2.5 8C5.5 10 8 11 10.5 11S14 9.5 14 7Z',
    ),
    path('M20 7L21.5 8L20 9'),
    path('M15.9 3.8C15.9 2.3 18.4 1.8 18.63 4'),
    path('M10 18.3L10 21M14.5 18.1L14.5 21'),
    path('M7.5 13.5C8.5 16 11.5 16 14 14'),
    dot(17, 7),
  ],
  chick: (p) => [
    round(12, 13, 7.5, p),
    path('M12 5.5C11.5 4 12 3 13.5 2.5'),
    dot(9.5, 11),
    dot(14.5, 11),
    poly(
      [
        [10.5, 13],
        [13.5, 13],
        [12, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 20L9.5 21.5M14.5 20L14.5 21.5'),
  ],
  quail: () => [
    path(
      'M4.5 12C6.5 9 9.5 8.5 12 9C12.5 6.5 14.5 5 16.5 5.5S19.5 7.5 19.5 9.5L19.5 11C19.5 16 16 18.5 11.5 18.5S3.5 15.5 2.5 11Z',
    ),
    path('M19.5 8.5L21.3 9.5L19.5 10.5'),
    path('M16.5 5.5C16 3 17.5 2.5 19.5 3.5'),
    path('M9.5 18.3L9.5 21M13.5 18.4L13.5 21'),
    path('M7 13C9 15.5 12 15 14 12.5'),
    dot(16.5, 9),
  ],
  'guinea-fowl': () => [
    path(
      'M2.5 16C2.5 11 6.5 7 11.5 7C14.5 7 15.5 8 16 9L16 5.5C16 2.5 20 2.5 20 5L20 11C20 16 16.5 18.5 12 18.5L5.5 18.5Z',
    ),
    path('M20 5.5L21.5 7L20 8'),
    path('M8.5 18.5L8.5 21M13.5 18.5L13.5 21'),
    dot(17.5, 6),
    path('M6.5 13L6.51 13ZM9.5 11L9.51 11ZM10.5 15L10.51 15ZM13.5 13L13.51 13Z'),
  ],
  pheasant: () => [
    path('M13 8.5C13 6 14.5 4 16.5 4S20 5.5 20 7L21.5 8L20 9C20 13.5 17.5 16.5 13.5 16.5C10.5 16.5 9 15 8.5 13.5Z'),
    path('M8.5 13.5C6 15.5 4 18 2.5 20.5C6.5 20 10.5 18 12.5 16.5'),
    path('M13.5 16.5L13.5 20.5M16.7 15.05L16.7 20.5'),
    path('M14 9C15.5 9.5 17.5 9.5 20 9'),
    dot(17, 6.5),
  ],
  ostrich: () => [
    path(
      'M15 10L15 4.5C15 2 18.5 2 19 4.2L21.5 5.2L18.5 6L18.5 11C18.5 13.5 16.5 14.5 14.5 14.5L9 14.5C6 14.5 4 13 4 11C2.5 10 3.5 8 5 8.5C5 6.5 7.5 5.5 9 7C10 5.5 13 5.5 15 10Z',
    ),
    path('M10 14.5L8 21L10.5 21M13.5 14.5L15 21L17.5 21'),
    dot(17, 4.5),
  ],
  emu: () => [
    path(
      'M15 9.5L15 5C15 2 18.5 2 19.5 4.5L21.5 5.5L19 6.5L19 14L17.5 15.5L16 14.5L14.5 16.5L12.5 15L10.5 17L8.5 15.2L6.5 16.5L5.5 14L3.5 14.5C3.5 10.5 6.5 8 10.5 8C12.5 8 13.5 8.5 15 10.5Z',
    ),
    path('M9.5 16L9.5 21L11.5 21M14 15.7L14 21L16 21'),
    dot(17.5, 5),
  ],
  sheepdog: () => [
    path(
      'M8 6.5C10.5 5.5 13.5 5.5 16 6.5C17.5 3.5 20.5 2.5 21.5 5.5L20.5 10L19 8L18 14C17 18 14.5 21 12 21S7 18 6 14L5 8L3.5 10L2.5 5.5C3.5 2.5 6.5 3.5 8 6.5Z',
    ),
    path('M12 5.75L12 11'),
    path('M10.5 14.5L13.5 14.5L12 16Z'),
    path('M10 18h4'),
    dot(8.5, 11.5),
    dot(15.5, 11.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  yak: P(7, ['press'], press(ALL, [12.01, 21.5], 1)),
  bison: P(6, ['press'], press(ALL, [11.75, 20.5], 1)),
  hen: P(6, ['bounce'], lift(ALL, [12, 21], 1)),
  chick: P(6, ['bounce'], lift(ALL, [12, 21.5], 1)),
  quail: P(6, ['bounce'], lift(ALL, [11.9, 21], 1)),
  'guinea-fowl': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  pheasant: P(5, ['swing'], swing(1, [9, 13.5], 8)),
  ostrich: P(3, ['bounce'], lift(ALL, [12.38, 21], 1)),
  emu: P(3, ['bounce'], lift(ALL, [12.5, 21], 1)),
  sheepdog: P(6, ['press'], press(ALL, [12, 21], 1)),
}
