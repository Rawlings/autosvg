// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'moss-rock': 'nature',
  'dead-tree': 'nature',
  'fallen-tree': 'nature',
  'ginkgo-leaf': 'nature',
  'holly-sprig': 'nature',
  'chestnut-husk': 'nature',
  'forest-trail': 'nature',
  'fire-lookout-tower': 'nature',
}

export const recipes: Record<string, Recipe> = {
  'moss-rock': (p) => [
    poly(
      [
        [3, 19],
        [5, 10],
        [10, 5],
        [16.5, 6.5],
        [21, 13],
        [21, 19],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 8C7.5 11 10.5 9.5 11 11.5S14 13 14.5 11S17 10 18.8 9.8'),
  ],
  'dead-tree': (p) => [
    path('M10 21L10 13L4.5 8.5L4.5 4'),
    path('M14 21L14 10L19.5 6L19.5 3'),
    path('M4.5 8.5L2.5 7'),
    pline(
      [
        [14, 14],
        [19, 12.5],
        [21, 9],
      ],
      [0, 1, 0],
      p,
    ),
    path('M10 13C12 11.5 12 9 11 7L12 2.5'),
    path('M6 21L18 21'),
  ],
  'fallen-tree': (p) => [
    path('M6 13C4.5 13 3.5 14.8 3.5 17S4.5 21 6 21S8.5 19.2 8.5 17S7.5 13 6 13Z'),
    path('M6 13L19 13L21.5 17L19 21L6 21'),
    pline(
      [
        [12, 13],
        [15, 7.5],
        [18.5, 6],
      ],
      [0, 1, 0],
      p,
    ),
    path('M15 7.5L13 3.5'),
  ],
  'ginkgo-leaf': () => [
    path('M12 16C9 15 4.5 13.5 2.5 9C4.5 5 7.5 3 10.5 3.5L12 7.5L13.5 3.5C16.5 3 19.5 5 21.5 9C19.5 13.5 15 15 12 16Z'),
    path('M12 16C12 18.5 11.5 20 10 21.5'),
  ],
  'holly-sprig': (p) => [
    path(
      'M10.5 13.5C8.5 14.5 7 14 6 13C6 12 5.5 11 3 10.5C4.5 9 4.5 7.5 3.5 5.5C5.5 6 6.5 5.5 7 3.5C8 5 9 5.5 11 5C10.5 7 11 8 12 9C10.5 10 10.5 11.5 10.5 13.5Z',
    ),
    path(
      'M13.5 13.5C15.5 14.5 17 14 18 13C18 12 18.5 11 21 10.5C19.5 9 19.5 7.5 20.5 5.5C18.5 6 17.5 5.5 17 3.5C16 5 15 5.5 13 5C13.5 7 13 8 12 9C13.5 10 13.5 11.5 13.5 13.5Z',
    ),
    round(12, 18.5, 2.5, p),
    round(7, 19, 2, p),
    round(17, 19, 2, p),
  ],
  'chestnut-husk': () => [
    path('M6.5 13C6.5 8 10 6.5 12 3.5C14 6.5 17.5 8 17.5 13'),
    path(
      'M2.5 11.5L6.5 13L8.5 11L10.5 13.5L12 11L13.5 13.5L15.5 11L17.5 13L21.5 11.5L19.5 15.5L21.5 16.5L18 18L18.5 21L15 20L13.5 21.5L12 19.5L10.5 21.5L9 20L5.5 21L6 18L2.5 16.5L4.5 15.5Z',
    ),
  ],
  'forest-trail': () => [
    path('M9 21.5C9 17.5 15 16.5 14 12.5S9.5 10 11 7'),
    path('M17 21.5C17 17.5 19 15.5 17 12S13 9.5 13 7'),
    path('M5.5 3L3 9L8 9Z'),
    path('M18.5 3L16 9L21 9Z'),
    path('M5.5 9L5.5 12'),
    path('M18.5 9L18.5 12'),
  ],
  'fire-lookout-tower': (p) => [
    rect(7, 7.5, 10, 6, 0),
    poly(
      [
        [5, 7.5],
        [12, 2.5],
        [19, 7.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 7.5L12 13.5'),
    path('M5 13.5L19 13.5'),
    path('M8 13.5L5 21.5'),
    path('M16 13.5L19 21.5'),
    path('M6.5 17.5L17.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'moss-rock': P(2, ['pop'], pop(ALL, [12.19, 19], 0.08)),
  'dead-tree': P(6, ['swing'], swing(ALL, [11.75, 21], 3)),
  'fallen-tree': P(4, ['rattle'], rattle(ALL, [12.5, 21], 0.8)),
  'ginkgo-leaf': P(2, ['swing'], swing(ALL, [12, 21.5], 8)),
  'holly-sprig': P(5, ['swing'], swing(ALL, [12, 21], 6)),
  'chestnut-husk': P(2, ['swing'], swing(ALL, [12, 21.5], 6)),
  'forest-trail': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  'fire-lookout-tower': P(7, ['pop'], pop(ALL, [12, 21.5], 0.08)),
}
