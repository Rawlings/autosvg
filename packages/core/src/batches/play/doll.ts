// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  doll: 'play',
  'robot-toy': 'play',
  'board-game': 'play',
  confetti: 'play',
  fireworks: 'play',
  'party-hat': 'play',
  'mask-carnival': 'play',
  pinata: 'play',
  'wedding-rings': 'play',
}

export const recipes: Record<string, Recipe> = {
  doll: (p) => [
    round(12, 6.5, 3.5, p),
    path('M8.5 6C6 6.5 5.5 9 4.5 9.5M15.5 6C18 6.5 18.5 9 19.5 9.5'),
    path('M10.26 9.54L6.5 18L17.5 18L13.74 9.54'),
    path('M10 18L10 21.5'),
    path('M14 18L14 21.5'),
    path('M8.8 12.8L5.5 14.5'),
    path('M15.2 12.8L18.5 14.5'),
  ],
  'robot-toy': (p) => [
    rect(4, 3, 13, 8.5, R(2.5, p, 4.25)),
    dot(8, 7),
    dot(13, 7),
    rect(6, 14, 9, 5, R(1.5, p, 2.5)),
    path('M6 15C4 15 3 16 3 18.5M8.5 19L8.5 21.5M12.5 19L12.5 21.5'),
    path(
      'M15 16L18 16C17 12.5 21.5 12 21.5 14.3C21.5 15.5 19.5 16 18 16C19.5 16 21.5 16.5 21.5 17.7C21.5 20 17 19.5 18 16',
    ),
  ],
  'board-game': (p) => [
    rect(3.5, 9.5, 10, 10, R(2, p, 5)),
    dot(6.5, 12.5),
    dot(8.5, 14.5),
    dot(10.5, 16.5),
    round(18, 7.5, 2.5, p),
    path('M17.07 9.82C17 14 16 16.5 15 19.5L21 19.5C20 16.5 19 14 18.93 9.82'),
  ],
  confetti: (p) => [
    poly(
      [
        [2.5, 21.5],
        [7.5, 9],
        [15, 16.5],
      ],
      [1.2, 1.2, 1.2],
      p,
    ),
    path('M5 15.5L8.5 19'),
    path('M10 7.5C9 5.5 11.5 5 10.5 3M13.5 10.5C14 8 15.5 7 18 6.5M16.5 14.5C18 13 19 14.5 21 13.5'),
    dot(15, 4),
    dot(20, 10),
    dot(20, 19),
  ],
  fireworks: () => [
    path(
      'M9 6.5L9 2.5M9 11.5L9 15.5M6.5 9L2.5 9M11.5 9L15.5 9M7.2 7.2L4.8 4.8M10.8 7.2L13.2 4.8M7.2 10.8L4.8 13.2M10.8 10.8L13.2 13.2',
    ),
    path(
      'M17.5 14.2L17.5 12M17.5 17.8L17.5 20M15.7 16L13.5 16M19.3 16L21.5 16M16.2 14.7L14.9 13.4M18.8 14.7L20.1 13.4M16.2 17.3L14.9 18.6M18.8 17.3L20.1 18.6',
    ),
    path('M3 21.5C5.5 21 8 19.5 9 18'),
  ],
  'party-hat': (p) => [
    path('M12 5.5L5 19.5C9 22 15 22 19 19.5Z'),
    round(12, 4, 1.5, p),
    path('M8.8 11.9L15.3 12.1'),
    path('M6.8 15.9L17.4 16.3'),
  ],
  'mask-carnival': () => [
    path(
      'M3 11.5C5.5 9.5 8.5 9.5 12 11.5C15.5 9.5 18.5 9.5 21 11.5C21 16.5 19 19 16 19C14 19 13.5 17 12 17S10 19 8 19C5 19 3 16.5 3 11.5Z',
    ),
    path('M6 14C7.2 13 8.8 13 10 14C8.8 15 7.2 15 6 14Z'),
    path('M14 14C15.2 13 16.8 13 18 14C16.8 15 15.2 15 14 14Z'),
    path('M18.89 10.33C19 8 19 6.5 21 5.5'),
  ],
  pinata: () => [
    path('M12 6L14.4 10.9L19.9 11.6L15.9 15.4L16.9 20.9L12 18.3L7.1 20.9L8.1 15.4L4.1 11.6L9.6 10.9Z'),
    path('M12 3.5L12 6'),
    path('M8.1 15.4L10.05 13.6L12 15.4L13.95 13.6L15.9 15.4'),
    path('M4.1 11.6C2.3 12.8 4.6 14.2 2.8 16M19.9 11.6C21.7 12.8 19.4 14.2 21.2 16'),
  ],
  'wedding-rings': (p) => [round(9, 14, 6, p), round(15, 14, 6, p), path('M6.5 4.5L8 3L10 3L11.5 4.5L9 7.5Z')],
}

export const poses: Record<string, PoseSpec> = {
  doll: P(7, ['swing'], swing(ALL, [12, 21.5], 6)),
  'robot-toy': P(6, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'board-game': P(6, ['lift'], lift([4, 5], [18, 19.5], 1.5)),
  confetti: P(6, ['pop'], pop([2, 3, 4, 5], [9.76, 19.5], 0.12)),
  fireworks: P(3, ['pop'], pop(0, [9, 9], 0.12)),
  'party-hat': P(4, ['rattle'], swing(ALL, [12, 21.38], 8)),
  'mask-carnival': P(4, ['swing'], swing(ALL, [12, 12.25], 6)),
  pinata: P(4, ['swing'], swing(ALL, [12, 3.5], 7)),
  'wedding-rings': P(3, ['swing'], swing([0, 2], [9, 14], 6)),
}
