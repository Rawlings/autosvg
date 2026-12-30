// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  recorder: 'instruments',
  'pan-flute': 'instruments',
  ocarina: 'instruments',
  bansuri: 'instruments',
  shakuhachi: 'instruments',
  oboe: 'instruments',
  bassoon: 'instruments',
  'bass-clarinet': 'instruments',
  sousaphone: 'instruments',
  bugle: 'instruments',
  alphorn: 'instruments',
  didgeridoo: 'instruments',
  harmonica: 'instruments',
}

export const recipes: Record<string, Recipe> = {
  recorder: () => [
    path('M10.5 2.5h3c.3 1.7.8 3.3 .8 5V17c0 1.8.7 2.7 1.2 4.5h-7c.5-1.8 1.2-2.7 1.2-4.5V7.5c0-1.7.5-3.3 .8-5z'),
    path('M9.7 6.5L14.3 6.5'),
    dot(12, 10),
    dot(12, 13),
    dot(12, 16),
  ],
  'pan-flute': (p) => [
    poly(
      [
        [3, 3],
        [21, 3],
        [21, 11],
        [3, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.5 3L7.5 18.9'),
    path('M12 3L12 16.3'),
    path('M16.5 3L16.5 13.6'),
    path('M3 7.5L21 7.5'),
  ],
  ocarina: () => [
    path('M3 15.5C3 11.5 6.5 9 11 9C15 9 18.5 11.5 21.5 14C19 17 15.5 19 10.5 19C6 19 3 18 3 15.5Z'),
    path('M8 9.5L8 6.5C8 5.9 8.4 5.5 9 5.5L12 5.5C12.6 5.5 13 5.9 13 6.5L13 9.2'),
    dot(7.5, 14),
    dot(11, 13),
    dot(10, 16.5),
    dot(14, 15),
  ],
  bansuri: (p) => [
    rect(2.5, 5, 19, 4.5, R(2, p, 2.25)),
    path('M6 5L6 9.5'),
    dot(10, 7.5),
    dot(13, 7.5),
    dot(16, 7.5),
    path('M18.5 9.5L18.5 13M18.5 13L16.5 19L20.5 19Z'),
  ],
  shakuhachi: () => [
    path(
      'M10 4.5L14 2.5C14 7.5 14 12.5 14.5 16.5C14.8 18.5 16.5 18.5 16.5 20S15 21.5 12 21.5S9 21 9.5 19.5C10.3 16.5 10 9.5 10 4.5Z',
    ),
    path('M8 8.5L16 8.5'),
    path('M8 15.5L16 15.5'),
    dot(12, 12),
  ],
  oboe: () => [
    path('M21.5 2.5L18 6'),
    path('M16.5 4.5L19.5 7.5L9 18L9 20.5L3.5 15L6 15Z'),
    dot(14.5, 9.5),
    dot(12, 12),
    dot(9, 15),
  ],
  bassoon: (p) => [
    rect(10.5, 8, 4, 13.5, R(1.5, p, 2)),
    rect(14.5, 2.5, 4, 19, R(1.5, p, 2)),
    path('M10.5 12C8 12 6 10.5 6 7.5L6 5.5'),
    dot(12.5, 15),
    dot(16.5, 7),
  ],
  'bass-clarinet': () => [
    path(
      'M8 6L11.5 6L11.5 16.5C11.5 18 14.5 18 14.5 16.5L14.5 15C14.5 13.5 14 12.5 13 11.5L20.5 11.5C19.5 12.5 19 13.5 19 15L19 16.5C19 20.5 8 20.5 8 16.5Z',
    ),
    path('M9.75 6C9.75 2.5 7 2 3.5 4'),
    path('M11 19.22L11 21.5'),
    dot(10, 9.5),
    dot(10, 13.5),
  ],
  sousaphone: (p) => [
    round(9, 8.5, 6, p),
    round(9, 8.5, 2, p),
    path('M15 9C18.5 9.5 21 12 21 15.5S18 21.5 13.5 21.5S6 19 6 13.8'),
    path('M14.11 11.64C16.2 12.5 17.2 13.8 17.2 15.5C17.2 17.3 15.7 18.5 13.7 18.5S10.5 17.3 10.5 15.5L10.5 14.32'),
    path('M2.5 17.5L6.57 17.5'),
  ],
  bugle: (p) => [
    path('M21 6C19 9 16.5 10.5 13 10.5L3 10.5'),
    path('M21 18.5C19.7 16.7 18.2 15.5 16.5 15'),
    path('M21 6L21 18.5'),
    rect(6, 10.5, 10.5, 8, R(4, p, 4)),
    path('M3 9L3 12'),
  ],
  alphorn: () => [
    path(
      'M2.5 4L4 2.5L15.5 15.5C16.5 16.5 17.5 16 17.5 15L15.5 11.5L21.5 11.5C21.5 17.5 19.5 21.5 16 21.5C14 21.5 13 20.5 11.5 19Z',
    ),
    path('M5.85 9.59L8.24 7.29'),
  ],
  didgeridoo: () => [
    path('M18.5 2.5L21.5 5.5C16 11 13 16 9 21.5L2.5 15C8 11 13 8 18.5 2.5Z'),
    path('M13.26 7.2L16.8 10.74'),
    path('M7.25 11.64L12.29 16.85'),
    dot(11.5, 12.5),
  ],
  harmonica: (p) => [
    rect(2.5, 7, 19, 10, R(2.5, p, 5)),
    rect(5.5, 10.5, 13, 3.5, R(0.5, p, 1.75)),
    path('M8.75 10.5L8.75 14M12 10.5L12 14M15.25 10.5L15.25 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  recorder: P(5, ['rattle'], swing(ALL, [12, 2.5], 6)),
  'pan-flute': P(5, ['swing'], swing(ALL, [12, 11.88], 8)),
  ocarina: P(6, ['boil'], pop(ALL, [12.25, 12.25], 0.08)),
  bansuri: P(6, ['swing'], swing(5, [18.5, 9.5], 12)),
  shakuhachi: P(4, ['rattle'], swing(ALL, [12.25, 2.5], 6)),
  oboe: P(5, ['swing'], swing(ALL, [12.5, 11.5], 8)),
  bassoon: P(5, ['swing'], swing(ALL, [12.25, 21.5], 6)),
  'bass-clarinet': P(5, ['swing'], swing(ALL, [12, 12.17], 6)),
  sousaphone: P(5, ['boil'], pop([0, 1], [9, 8.5], 0.08)),
  bugle: P(5, ['rattle'], rattle(ALL, [3, 12.25], 0.8)),
  alphorn: P(2, ['rattle'], rattle(0, [2.5, 12], 0.8), on(1, [7.04, 8.44], pulse(1, { t: 0.3, w: 0.7, s: 0.1 }))),
  didgeridoo: P(4, ['rattle'], swing(ALL, [12, 12], 6)),
  harmonica: P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
}
