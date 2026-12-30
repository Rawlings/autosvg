// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stack-frames': 'code',
  'cron-clock': 'code',
  'environment-layers': 'code',
  'repository-folder': 'code',
  'code-window': 'code',
  'markdown-file': 'code',
  'source-map': 'code',
  'dependency-graph': 'code',
  'null-symbol': 'code',
  'sandbox-pit': 'code',
}

export const recipes: Record<string, Recipe> = {
  'stack-frames': (p) => [
    rect(8.5, 2.5, 13, 4.5, R(1.5, p, 2.25)),
    rect(8.5, 10, 13, 4.5, R(1.5, p, 2.25)),
    rect(8.5, 17, 13, 4.5, R(1.5, p, 2.25)),
    path('M2.5 5H6M4.5 3.5L6 5 4.5 6.5'),
  ],
  'cron-clock': (p) => [
    path('M20.5 12A8.5 8.5 0 1 1 17.87 5.92'),
    pline(
      [
        [18.5, 2.5],
        [18, 6],
        [14.5, 6.2],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [12, 7.5],
        [12, 12],
        [15, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'environment-layers': (p) => [
    poly(
      [
        [12, 3],
        [21, 7.5],
        [12, 12],
        [3, 7.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3, 12],
        [12, 16.5],
        [21, 12],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [3, 16.5],
        [12, 21],
        [21, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'repository-folder': (p) => [
    path('M3 6.5c0-1.1.9-2 2-2h4L11 7h8c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2z'),
    round(9, 11, 1.5, p),
    round(9, 16, 1.5, p),
    round(15, 11, 1.5, p),
    path('M9 12.5L9 14.5'),
    path('M15 12.5c0 2.5-3 3.5-4.5 3.5'),
  ],
  'code-window': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M3 8.5L21 8.5'),
    pline(
      [
        [9.5, 11.5],
        [7, 14.25],
        [9.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.5, 11.5],
        [17, 14.25],
        [14.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'markdown-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    path('M8 17L8 12L10 14.5L12 12L12 17'),
    path('M15.5 12L15.5 16.79'),
    pline(
      [
        [14, 15.5],
        [15.5, 17],
        [17, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'source-map': (p) => [
    path('M12 21.5c-4-3.8-7-7.4-7-11.5a7 7 0 0 1 14 0c0 4.1-3 7.7-7 11.5z'),
    pline(
      [
        [10, 7.5],
        [7.8, 10],
        [10, 12.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [14, 7.5],
        [16.2, 10],
        [14, 12.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'dependency-graph': (p) => [
    round(6, 6, 3, p),
    round(18, 9, 3, p),
    round(9, 18, 3, p),
    path('M8.9 6.5L15.1 8.5'),
    path('M6.6 8.9L8.4 15.1'),
    path('M15.8 11L11.2 16'),
  ],
  'null-symbol': (p) => [round(12, 12, 7, p), path('M4 20L20 4')],
  'sandbox-pit': (p) => [
    path(
      'M3 7.5v-2C3 4.1 4.1 3 5.5 3h2M10.5 3h3M16.5 3h2C19.9 3 21 4.1 21 5.5v2M21 10.5v3M21 16.5v2c0 1.4-1.1 2.5-2.5 2.5h-2M13.5 21h-3M7.5 21h-2C4.1 21 3 19.9 3 18.5v-2M3 13.5v-3',
    ),
    poly(
      [
        [12, 7],
        [16.5, 9.5],
        [16.5, 14.5],
        [12, 17],
        [7.5, 14.5],
        [7.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 9.5L12 12L16.5 9.5'),
    path('M12 12L12 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stack-frames': P(4, ['point'], rattle(3, [4.25, 5], 0.8)),
  'cron-clock': P(3, ['turn'], swing(2, [12, 12], 40)),
  'environment-layers': P(3, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'repository-folder': P(6, ['pop'], pop([1, 2, 3, 4, 5], [12, 13.5], 0.12)),
  'code-window': P(4, ['type'], lift([2, 3], [12, 14.25], 0.8)),
  'markdown-file': P(5, ['lift'], lift([3, 4], [15.5, 14.4], 0.9)),
  'source-map': P(3, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'dependency-graph': P(6, ['pop'], pop(ALL, [12, 12], 0.06)),
  'null-symbol': P(2, ['swing'], swing(1, [12, 12], 15)),
  'sandbox-pit': P(4, ['lift'], lift([1, 2, 3], [12, 12.03], 0.9)),
}
