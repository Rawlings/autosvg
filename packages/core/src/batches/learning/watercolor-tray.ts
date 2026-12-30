// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'watercolor-tray': 'learning',
  'safety-scissors': 'learning',
  'hall-pass': 'learning',
  'report-card': 'learning',
  'exam-paper': 'learning',
  'answer-sheet': 'learning',
  'graded-paper': 'learning',
  'gold-star-sticker': 'learning',
  'honor-roll-ribbon': 'learning',
  'class-ring': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'watercolor-tray': (p) => [
    path('M12 2.5C14 5.5 15.2 6.8 15.2 8.3A3.2 3.2 0 0 1 8.8 8.3C8.8 6.8 10 5.5 12 2.5Z'),
    rect(2.5, 14, 19, 7, R(1.5, p, 3.5)),
    round(7, 17.5, 1.5, p),
    round(12, 17.5, 1.5, p),
    round(17, 17.5, 1.5, p),
  ],
  'safety-scissors': (p) => [
    round(6, 17, 3, p),
    round(18, 17, 3, p),
    path('M8.2 14.9L16.5 5C18 3.5 20.5 5.3 19 7L13.88 12.6'),
    path('M15.8 14.9L7.5 5C6 3.5 3.5 5.3 5 7L10.12 12.6'),
  ],
  'hall-pass': (p) => [
    rect(5, 7, 14, 14.5, R(2, p, 7)),
    round(12, 5, 2.5, p),
    round(12, 12, 2, p),
    path('M8.5 18C8.5 16 10 15 12 15S15.5 16 15.5 18'),
  ],
  'report-card': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M8 8L10.5 8'),
    path('M8 12L10.5 12'),
    path('M8 16L16 16'),
    pline(
      [
        [12.5, 12],
        [14.75, 7],
        [17, 12],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M13.5 10L16 10'),
  ],
  'exam-paper': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    path('M8 7L16 7'),
    round(9, 11.5, 1.5, p),
    path('M12.5 11.5L16 11.5'),
    round(9, 16.5, 1.5, p),
    path('M12.5 16.5L16 16.5'),
  ],
  'answer-sheet': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    round(8.5, 8, 1, p),
    round(12, 8, 1, p),
    round(15.5, 8, 1, p),
    round(8.5, 13, 1, p),
    dot(12, 13),
    round(15.5, 13, 1, p),
  ],
  'graded-paper': (p) => [
    rect(4.5, 3, 15, 18, R(2, p, 7.5)),
    pline(
      [
        [7.5, 12],
        [10, 6.5],
        [12.5, 12],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8.5 10L11.5 10'),
    path('M13.5 9L17 9'),
    path('M15.25 7.25L15.25 10.75'),
    path('M8 16.5L16 16.5'),
  ],
  'gold-star-sticker': (p) => [
    round(12, 12, 9, p),
    poly(
      [
        [12, 6.5],
        [13.8, 10.2],
        [17.8, 10.7],
        [14.9, 13.5],
        [15.6, 17.5],
        [12, 15.6],
        [8.4, 17.5],
        [9.1, 13.5],
        [6.2, 10.7],
        [10.2, 10.2],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'honor-roll-ribbon': (p) => [
    round(12, 9, 6.5, p),
    poly(
      [
        [12, 5.8],
        [13, 7.8],
        [15.2, 8.1],
        [13.6, 9.7],
        [14, 11.9],
        [12, 10.8],
        [10, 11.9],
        [10.4, 9.7],
        [8.8, 8.1],
        [11, 7.8],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    pline(
      [
        [8.5, 14.5],
        [7, 21.5],
        [10, 19.5],
        [12, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [15.5, 14.5],
        [17, 21.5],
        [14, 19.5],
        [12, 21],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'class-ring': (p) => [
    round(12, 15, 6.5, p),
    round(12, 15, 4, p),
    poly(
      [
        [8.5, 9.3],
        [9.5, 3.5],
        [14.5, 3.5],
        [15.5, 9.3],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'watercolor-tray': P(5, ['bounce'], lift(0, [12, 7], 1.2)),
  'safety-scissors': P(4, ['rattle'], swing([0, 3], [12, 10.5], 6), swing([1, 2], [12, 10.5], -6)),
  'hall-pass': P(4, ['swing'], swing(ALL, [12, 4], 6)),
  'report-card': P(6, ['pop'], pop([4, 5], [14.75, 10], 0.12)),
  'exam-paper': P(6, ['pop'], pop([2, 4], [9, 14], 0.12)),
  'answer-sheet': P(7, ['pop'], pop(5, [12, 13], 0.4)),
  'graded-paper': P(6, ['pop'], pop([3, 4], [15.25, 9], 0.2)),
  'gold-star-sticker': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'honor-roll-ribbon': P(4, ['swing'], swing([2, 3], [12, 15], 5)),
  'class-ring': P(3, ['pop'], pop(2, [12, 8.5], 0.15)),
}
