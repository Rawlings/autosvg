// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thread-gauge': 'tools',
  'sine-bar': 'tools',
  'surface-plate': 'tools',
  'v-block': 'tools',
  'magnetic-base': 'tools',
  'rivet-gun': 'tools',
  'hand-riveter': 'tools',
  'hand-crimper': 'tools',
  'bench-grinder': 'tools',
  'wire-brush': 'tools',
  'chipping-hammer': 'tools',
  'blacksmith-tongs': 'tools',
  'ball-peen-hammer': 'tools',
  'cross-peen-hammer': 'tools',
  'swage-block': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'thread-gauge': (p) => [
    rect(6, 14.5, 11, 6.5, R(3, p, 3.25)),
    path('M12 14.5L12 3L15 3L18 4.5L15 6L18 7.5L15 9L18 10.5L15 12L18 13.5L15 15L15 16'),
    dot(9.5, 18),
  ],
  'sine-bar': (p) => [
    path('M3 19L21.45 19'),
    round(6.5, 16.5, 2.5, p),
    round(18.5, 10, 2.5, p),
    rect(15.5, 12.5, 6, 6.5, R(0.5, p, 3)),
    poly(
      [
        [5, 11.5],
        [17.5, 5],
        [18.5, 7.5],
        [6, 14],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'surface-plate': (p) => [
    poly(
      [
        [5.5, 10],
        [18.5, 10],
        [21.5, 14],
        [2.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.5, 14],
        [2.5, 17],
        [21.5, 17],
        [21.5, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M5 17L5 21'),
    path('M19 17L19 21'),
    path('M12 12L12 8'),
    round(12, 5.5, 2.5, p),
  ],
  'v-block': (p) => [
    poly(
      [
        [3, 11],
        [8, 11],
        [12, 15],
        [16, 11],
        [21, 11],
        [21, 21],
        [3, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(12, 8.5, 4.5, p),
  ],
  'magnetic-base': (p) => [
    rect(2.5, 15, 11, 6, R(1, p, 3)),
    round(8, 18, 1, p),
    pline(
      [
        [6, 15],
        [6, 4],
        [17.5, 4],
      ],
      [0, 1, 0],
      p,
    ),
    path('M17.5 4L17.5 7'),
    round(17.5, 10.5, 3.5, p),
    path('M17.5 14L17.5 21'),
  ],
  'rivet-gun': (p) => [
    rect(9, 3.5, 12, 7, R(2.5, p, 3.5)),
    poly(
      [
        [12.5, 10.5],
        [17, 10.5],
        [17, 15.5],
        [12.5, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(10, 15.5, 10, 6, R(1.5, p, 3)),
    rect(6, 5.5, 3, 3, R(0.5, p, 1.5)),
    path('M2.5 7L6 7'),
    path('M12.5 12.5L10 12.5'),
  ],
  'hand-riveter': (p) => [
    path('M10 2.5L14 2.5'),
    path('M12 2.5L12 5'),
    rect(9, 5, 6, 6.5, R(1.5, p, 3)),
    path('M10.5 11.5L7 21.5'),
    path('M13.5 11.5L17 21.5'),
    path('M8.5 17L15.5 17'),
  ],
  'hand-crimper': (p) => [
    path('M10.5 2.5L6.5 2.5L6.5 11.5L10.5 11.5L10.5 10C8 10 8 7 10.5 7L10.5 6.5C8.5 6.5 8.5 4 10.5 4Z'),
    path('M13.5 2.5L17.5 2.5L17.5 11.5L13.5 11.5L13.5 10C16 10 16 7 13.5 7L13.5 6.5C15.5 6.5 15.5 4 13.5 4Z'),
    round(12, 13, 1.5, p),
    path('M11 14L7 21.5'),
    path('M13 14L17 21.5'),
  ],
  'bench-grinder': (p) => [
    rect(2.5, 4, 4.5, 13, R(2, p, 2.25)),
    rect(17, 4, 4.5, 13, R(2, p, 2.25)),
    rect(7, 7, 10, 8, R(1, p, 4)),
    poly(
      [
        [9, 15],
        [15, 15],
        [17, 20.5],
        [7, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'wire-brush': (p) => [
    rect(2.5, 9, 12, 4.5, R(1.5, p, 2.25)),
    path('M14.5 10C17.5 10 17.5 6 21.5 6L21.5 9C18.5 9 18.5 12.5 14.5 12.5'),
    path('M4.5 13.5L3.5 18'),
    path('M7 13.5L6 18'),
    path('M9.5 13.5L8.5 18'),
    path('M12 13.5L11 18'),
  ],
  'chipping-hammer': (p) => [
    poly(
      [
        [3, 7],
        [9, 4.5],
        [16, 4.5],
        [20, 3],
        [20, 11],
        [16, 9.5],
        [9, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 9.5L12 13'),
    rect(9.5, 13, 5, 8.5, R(2, p, 2.5)),
    path('M9.5 16L14.5 16'),
    path('M9.5 18.5L14.5 18.5'),
  ],
  'blacksmith-tongs': (p) => [
    pline(
      [
        [9.5, 2.5],
        [9.5, 7],
        [14.5, 12],
        [17, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [14.5, 2.5],
        [14.5, 7],
        [9.5, 12],
        [7, 21.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    dot(12, 9.5),
    path('M9.5 4L14.5 4'),
  ],
  'ball-peen-hammer': (p) => [
    path(
      'M5 3.5L14 3.5C15 3.5 15.5 4 16 4.5C17.5 2.5 21 3 21 6.5S17.5 10.5 16 8.5C15.5 9 15 9.5 14 9.5L5 9.5C3.5 9.5 3 8 3 6.5S3.5 3.5 5 3.5Z',
    ),
    rect(8.5, 9.5, 4, 11.5, R(1.5, p, 2)),
  ],
  'cross-peen-hammer': (p) => [
    poly(
      [
        [2.5, 3.5],
        [13.5, 3.5],
        [21, 5.5],
        [21, 7.5],
        [13.5, 9.5],
        [2.5, 9.5],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M6.5 3.5L6.5 9.5'),
    rect(8.5, 9.5, 4, 11.5, R(1.5, p, 2)),
  ],
  'swage-block': (p) => [
    path('M3 4h4c0 4 5 4 5 0h9v5c-3 0-3 5 0 5v6H3z'),
    round(7.5, 15, 2, p),
    rect(13.5, 13.5, 3.5, 3.5, R(0.5, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thread-gauge': P(3, ['fan'], swing(1, [12, 16], 6)),
  'sine-bar': P(5, ['tilt'], swing([2, 4], [5.13, 13.81], 4)),
  'surface-plate': P(6, ['measure'], press([4, 5], [12, 7.5], 0.8)),
  'v-block': P(2, ['roll'], rattle(1, [12, 8.5], 0.8)),
  'magnetic-base': P(6, ['measure'], press(5, [17.5, 17.5], 0.8)),
  'rivet-gun': P(6, ['kick'], press(ALL, [2.5, 12.5], 1)),
  'hand-riveter': P(6, ['press'], press([3, 4], [12, 16.5], 0.8)),
  'hand-crimper': P(5, ['press'], press([0, 1], [12, 7], 0.8)),
  'bench-grinder': P(4, ['grind'], rattle([0, 1], [12, 10.5], 0.8)),
  'wire-brush': P(6, ['scrub'], rattle(ALL, [12, 12], 1)),
  'chipping-hammer': P(5, ['strike'], press(ALL, [11.9, 21.5], 1)),
  'blacksmith-tongs': P(4, ['clamp'], press([0, 1, 2, 3], [12, 12], 0.8)),
  'ball-peen-hammer': P(2, ['strike'], swing(ALL, [12, 21], 8)),
  'cross-peen-hammer': P(3, ['strike'], swing(ALL, [11.75, 21], 8)),
  'swage-block': P(3, ['strike'], press(ALL, [12, 20], 0.8)),
}
