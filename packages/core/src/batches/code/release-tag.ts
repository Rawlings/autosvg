// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'release-tag': 'code',
  'kanban-card': 'code',
  'sprint-loop': 'code',
  'code-diff': 'code',
  'minify-arrows': 'code',
  'feature-flag': 'code',
  'log-lines': 'code',
  'cache-lightning': 'code',
  'queue-line': 'code',
}

export const recipes: Record<string, Recipe> = {
  'release-tag': (p) => [
    poly(
      [
        [3.5, 3.5],
        [11.5, 3.5],
        [20.5, 12.5],
        [12.5, 20.5],
        [3.5, 11.5],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(8, 8, 1.5, p),
    path('M10.5 13L12.5 15L16 11.5'),
  ],
  'kanban-card': (p) => [
    path('M2.5 3.5H7M9.75 3.5h4.5M17 3.5h4.5'),
    rect(2.5, 7, 4.5, 6, R(1.5, p, 2.25)),
    rect(2.5, 15.5, 4.5, 5, R(1.5, p, 2.25)),
    rect(10, 7, 4.5, 10, R(1.5, p, 2.25)),
    rect(17, 7, 4.5, 4, R(1.5, p, 2)),
    rect(17, 13.5, 4.5, 7, R(1.5, p, 2.25)),
  ],
  'sprint-loop': (p) => [
    round(11, 11.5, 6.5, p),
    path('M3 18L20.29 18'),
    pline(
      [
        [16.72, 14.58],
        [20.5, 18],
        [17.5, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [10, 2.5],
        [12.5, 5],
        [10, 7.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'code-diff': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M12 4L12 20'),
    path('M5.5 12L9.5 12'),
    path('M14.5 12L18.5 12'),
    path('M16.5 10L16.5 14'),
  ],
  'minify-arrows': (p) => [
    path('M2.5 12L8.79 12'),
    pline(
      [
        [5.5, 8.5],
        [9, 12],
        [5.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M15.21 12L21.5 12'),
    pline(
      [
        [18.5, 8.5],
        [15, 12],
        [18.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M12 4.5L12 19.5'),
  ],
  'feature-flag': (p) => [
    path('M4.5 21L4.5 3.5'),
    path('M4.5 3.5H18.5c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H4.5'),
    rect(8.5, 6.5, 8, 5, R(2.5, p, 2.5)),
    dot(14, 9),
  ],
  'log-lines': () => [
    path('M3.5 5.5h2M3.5 12h2M3.5 18.5h2'),
    path('M9.5 5.5L20.5 5.5'),
    path('M9.5 12L17 12'),
    path('M9.5 18.5L19 18.5'),
  ],
  'cache-lightning': (p) => [
    path('M4 5.5C4 4.1 7.1 3 11 3s7 1.1 7 2.5S14.9 8 11 8 4 6.9 4 5.5z'),
    path('M4 5.5v13C4 19.9 7.1 21 11 21M18 5.5V8.5M4 12c0 1.4 3.1 2.5 7 2.5'),
    poly(
      [
        [18, 11],
        [14, 16.5],
        [17, 16.5],
        [16, 21.5],
        [21, 15.5],
        [18, 15.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'queue-line': (p) => [
    rect(2.5, 14, 4.5, 4.5, R(1, p, 2.25)),
    rect(10, 14, 4.5, 4.5, R(1, p, 2.25)),
    rect(17, 14, 4.5, 4.5, R(1, p, 2.25)),
    path('M4.75 10.5v-5M2.75 7.5l2-2 2 2'),
    path('M19.25 5.5v5M17.25 8.5l2 2 2-2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'release-tag': P(3, ['swing'], swing(ALL, [8, 8], 8)),
  'kanban-card': P(6, ['move'], lift(5, [19.25, 17], 0.9)),
  'sprint-loop': P(4, ['turn'], swing(3, [11, 11.5], 30)),
  'code-diff': P(5, ['pop'], pop([2, 3, 4], [12, 12], 0.12)),
  'minify-arrows': P(5, ['press'], ...stagger([0, 1], { x: 0.8, y: 0 })),
  'feature-flag': P(4, ['swing'], swing([1, 2, 3], [4.5, 9], 5)),
  'log-lines': P(4, ['stagger'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
  'cache-lightning': P(3, ['flicker'], flicker(2, [17.46, 16.1])),
  'queue-line': P(5, ['stagger'], ...stagger([0, 1, 2], { x: -1, y: 0 })),
}
