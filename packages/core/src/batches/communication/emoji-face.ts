// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'emoji-face': 'communication',
  'gif-bubble': 'communication',
  'send-later': 'communication',
  'mention-bubble': 'communication',
  'translate-bubble': 'communication',
  'hearing-loop': 'communication',
}

export const recipes: Record<string, Recipe> = {
  'emoji-face': (p) => [
    round(12, 12, 9.5, p),
    dot(8.5, 9.5),
    dot(15.5, 9.5),
    path('M7.5 14C9.5 17.5 14.5 17.5 16.5 14'),
  ],
  'gif-bubble': (p) => [
    poly(
      [
        [2.5, 3.5],
        [21.5, 3.5],
        [21.5, 17.5],
        [8.5, 17.5],
        [3.5, 21.5],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    path('M9 8.5C8.5 7.7 6 7.5 6 10.5S8.5 13.5 9 13L9 11L8 11'),
    path('M12 8L12 13'),
    path('M17.5 8L14.5 8L14.5 13'),
    path('M14.5 10.5L17 10.5'),
  ],
  'send-later': (p) => [
    poly(
      [
        [2.5, 8.5],
        [18, 3],
        [12, 18],
        [9.5, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 11.5L17.49 3.49'),
    round(17.5, 17.5, 4, p),
    path('M17.5 15.5L17.5 17.5L19 17.5'),
  ],
  'mention-bubble': (p) => [
    poly(
      [
        [2.5, 2.5],
        [21.5, 2.5],
        [21.5, 18.5],
        [8.5, 18.5],
        [3.5, 22],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    round(12, 10.5, 2.5, p),
    path('M14.5 8L14.5 11C14.5 13 18 13 18 10.5C18 7 15.5 5 12 5S6 7.5 6 10.5S8.5 16 12 16C13.3 16 14.5 15.6 15.5 15'),
  ],
  'translate-bubble': (p) => [
    pline(
      [
        [6, 13.5],
        [3, 16],
        [3, 13.5],
        [2.5, 13.5],
        [2.5, 2.5],
        [13.5, 2.5],
        [13.5, 9],
      ],
      [0, 2, 2, 2, 2, 2, 0],
      p,
    ),
    path('M5 10.5L7.5 5L10 10.5'),
    path('M5.74 9L9.26 9'),
    poly(
      [
        [10, 9],
        [21.5, 9],
        [21.5, 19],
        [19.5, 19],
        [19.5, 22],
        [16, 19],
        [10, 19],
      ],
      [2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    path('M13.5 12L18 12'),
    path('M13.5 16.5C16 16 17.5 14 18 12M13.5 12C14 14 15.5 16 18 16.5'),
  ],
  'hearing-loop': () => [
    path('M4 8.5C4 5 6.7 2.5 10 2.5S16 5 16 8.5C16 12 12.5 13 12 16C11.5 19.5 10 21.5 8 21.5C6.2 21.5 5 20.3 5 18.5'),
    path('M7.5 9C7.5 7.5 8.5 6.5 10 6.5S12.5 7.5 12.5 9S10.5 11 10 12.5'),
    path('M14 15L20 15'),
    path('M17 15L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'emoji-face': P(4, ['bounce'], lift([1, 2], [12, 9.5], 0.8), pop(3, [12, 15.31], 0.12)),
  'gif-bubble': P(5, ['pop'], pop([1, 2, 3, 4], [11.75, 10.62], 0.15)),
  'send-later': P(4, ['fly'], lift([0, 1], [10.5, 10.24], 1)),
  'mention-bubble': P(3, ['pop'], pop([1, 2], [12, 10.5], 0.12)),
  'translate-bubble': P(6, ['swap'], lift([0, 1, 2], [8, 8.92], 0.8), lift([3, 4, 5], [15.75, 15.09], -0.8)),
  'hearing-loop': P(4, ['pulse'], pop(1, [10, 9.5], 0.15)),
}
