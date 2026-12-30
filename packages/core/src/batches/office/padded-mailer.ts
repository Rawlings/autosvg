// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'padded-mailer': 'office',
  postcard: 'office',
  'letterhead-paper': 'office',
  notepad: 'office',
  'legal-pad': 'office',
  'spiral-notebook': 'office',
  'composition-book': 'office',
  'journal-with-strap': 'office',
  planner: 'office',
  'desk-calendar': 'office',
}

export const recipes: Record<string, Recipe> = {
  'padded-mailer': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M4 7L20 7'),
    round(9, 12, 2, p),
    round(15, 12, 2, p),
    round(12, 16.5, 2, p),
  ],
  postcard: (p) => [
    rect(2.5, 5, 19, 14, R(2, p, 7)),
    path('M12 8L12 16'),
    rect(15, 7.5, 4, 4, R(0.5, p, 2)),
    path('M5.5 9L9 9M5.5 12L9 12M5.5 15L9 15M15 15L19 15'),
  ],
  'letterhead-paper': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    round(9, 7, 2, p),
    path('M13 7L16 7'),
    path('M4.5 10.75L19.5 10.75'),
    path('M8 14.5L16 14.5M8 17.5L13 17.5'),
  ],
  notepad: (p) => [
    rect(4.5, 4, 15, 17.5, R(2, p, 7.5)),
    path('M4.5 7.5L19.5 7.5'),
    path('M8 2.5L8 5.5'),
    path('M12 2.5L12 5.5'),
    path('M16 2.5L16 5.5'),
    path('M8 11.5L16 11.5M8 14.5L16 14.5M8 17.5L13 17.5'),
  ],
  'legal-pad': (p) => [
    rect(4.5, 2.5, 15, 19, R(1.5, p, 7.5)),
    path('M4.5 6.5L19.5 6.5'),
    path('M8.5 6.5L8.5 21.5'),
    path('M11.5 10.5L16.5 10.5M11.5 14L16.5 14M11.5 17.5L16.5 17.5'),
  ],
  'spiral-notebook': (p) => [
    rect(5.5, 2.5, 14, 19, R(2, p, 7)),
    path('M3.5 6L7.5 6M3.5 10L7.5 10M3.5 14L7.5 14M3.5 18L7.5 18'),
    rect(10.5, 6, 6, 4, R(1, p, 2)),
  ],
  'composition-book': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M7.5 2.5L7.5 21.5'),
    rect(10.5, 6, 7, 5.5, R(1.5, p, 2.75)),
    dot(11, 15),
    dot(16, 14.5),
    dot(13.5, 18),
    dot(17, 18.5),
  ],
  'journal-with-strap': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    path('M8 2.5L8 21.5'),
    rect(14, 2.5, 3, 19, R(0.5, p, 1.5)),
  ],
  planner: (p) => [
    rect(3.5, 2.5, 14, 19, R(2, p, 7)),
    path('M17.5 6L20 6L20 10L17.5 10M17.5 12L20 12L20 16L17.5 16'),
    path('M6.5 8L8 9.5L11 6.5'),
    path('M6.5 15L8 16.5L11 13.5'),
    path('M13 9L14.5 9'),
    path('M13 16L14.5 16'),
  ],
  'desk-calendar': (p) => [
    poly(
      [
        [4.5, 6],
        [19.5, 6],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 3.5L8 8'),
    path('M16 3.5L16 8'),
    dot(8, 12.5),
    dot(12, 12.5),
    dot(16, 12.5),
    dot(8, 16.5),
    dot(12, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'padded-mailer': P(5, ['send'], lift(ALL, [12, 12], 1)),
  postcard: P(4, ['flip'], pop(2, [17, 9.5], 0.15)),
  'letterhead-paper': P(5, ['rise'], lift(ALL, [12, 12], 1)),
  notepad: P(6, ['jot'], press(ALL, [12, 21.5], 0.8)),
  'legal-pad': P(4, ['jot'], rattle(3, [14, 14], 0.8)),
  'spiral-notebook': P(3, ['flip'], rattle(1, [5.5, 12], 0.8)),
  'composition-book': P(7, ['flip'], pop(2, [14, 8.75], 0.12)),
  'journal-with-strap': P(3, ['snap'], lift(2, [15.5, 12], 1)),
  planner: P(6, ['check'], pop([2, 3], [8.75, 11.5], 0.12)),
  'desk-calendar': P(8, ['flip'], swing(ALL, [12, 20.5], 3)),
}
