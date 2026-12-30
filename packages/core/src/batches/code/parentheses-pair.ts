// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'parentheses-pair': 'code',
  'regex-pattern': 'code',
  'git-branch': 'code',
  'git-merge': 'code',
  'git-fork': 'code',
  'git-compare': 'code',
  'code-review': 'code',
  'bug-fix': 'code',
  'api-endpoint': 'code',
  'webhook-hook': 'code',
}

export const recipes: Record<string, Recipe> = {
  'parentheses-pair': () => [path('M8.5 3C2.5 8 2.5 16 8.5 21'), path('M15.5 3C21.5 8 21.5 16 15.5 21')],
  'regex-pattern': (p) => [
    rect(3.5, 14.5, 6, 6, R(1.5, p, 3)),
    path('M16 3.5L16 13.5'),
    path('M11.7 6L20.3 11'),
    path('M20.3 6L11.7 11'),
  ],
  'git-branch': (p) => [round(6, 18, 3, p), round(18, 6, 3, p), path('M6 3L6 15'), path('M18 9c0 5-4 9-9 9')],
  'git-merge': (p) => [round(6, 6, 3, p), round(18, 18, 3, p), path('M6 9L6 21'), path('M6 9c0 5 4 9 9 9')],
  'git-fork': (p) => [
    round(6, 5.5, 2.5, p),
    round(18, 5.5, 2.5, p),
    round(12, 18.5, 2.5, p),
    path('M6 8L6 9C6 10.7 7.3 12 9 12L15 12C16.7 12 18 10.7 18 9L18 8'),
    path('M12 12L12 16'),
  ],
  'git-compare': (p) => [
    round(5.5, 5.5, 2.5, p),
    round(18.5, 18.5, 2.5, p),
    path('M12.21 5.5L16 5.5C17.4 5.5 18.5 6.6 18.5 8L18.5 16'),
    pline(
      [
        [14.5, 3],
        [12, 5.5],
        [14.5, 8],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M11.79 18.5L8 18.5C6.6 18.5 5.5 17.4 5.5 16L5.5 8'),
    pline(
      [
        [9.5, 16],
        [12, 18.5],
        [9.5, 21],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'code-review': (p) => [
    round(10.5, 10.5, 8, p),
    pline(
      [
        [9, 7.8],
        [6.5, 10.5],
        [9, 13.2],
      ],
      [0, 0.8, 0],
      p,
    ),
    pline(
      [
        [12, 7.8],
        [14.5, 10.5],
        [12, 13.2],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M16.2 16.2L21 21'),
  ],
  'bug-fix': (p) => [
    rect(5, 6.5, 9, 11.5, R(4.5, p, 4.5)),
    path('M7.5 7L6 4M11.5 7L13 4'),
    path('M5.11 10L2.5 10M5.11 14.5L2.5 14.5M13.89 10L16.5 10M13.89 14.5L16.5 14.5'),
    path('M9.5 10.5L9.5 18'),
    pline(
      [
        [15.5, 18.5],
        [17.5, 20.5],
        [21.5, 16],
      ],
      [0, 0.8, 0],
      p,
    ),
  ],
  'api-endpoint': (p) => [
    path('M8 3.5C5.5 3.5 5.5 5 5.5 7.5S5 11.5 2.5 12C5 12.5 5.5 14 5.5 16.5S5.5 20.5 8 20.5'),
    path('M16 3.5C18.5 3.5 18.5 5 18.5 7.5S19 11.5 21.5 12C19 12.5 18.5 14 18.5 16.5S18.5 20.5 16 20.5'),
    round(12, 12, 2.5, p),
  ],
  'webhook-hook': () => [
    path(
      'M17.5 16.5L12.3 16.5C11.4 16.5 10.6 17.3 10.2 18.2C9.5 19.7 8 20.5 6.2 20.5C4.2 20.5 2.7 18.9 2.7 16.8C2.7 15.9 3 15.2 3.5 14.5',
    ),
    path(
      'M6.5 16.5L9.1 11.5C9.6 10.6 9.2 9.5 8.6 8.7C8.15 8.1 8.2 7.4 8.2 6.5C8.2 4.6 9.9 3 12 3C13.3 3 14.4 3.7 15 4.7',
    ),
    path('M11.5 6.5L14.9 11.5C15.4 12.4 16.6 12.6 17.8 12.5C19.8 12.5 21.5 14.3 21.5 16.5S19.9 20.5 17.8 20.5'),
    dot(6, 16.5),
    dot(12, 6.5),
    dot(18, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'parentheses-pair': P(2, ['open'], ...stagger([0, 1], { x: -1, y: 0 })),
  'regex-pattern': P(4, ['match'], swing([1, 2, 3], [16, 8.5], 30)),
  'git-branch': P(4, ['branch'], pop(1, [18, 6], 0.15)),
  'git-merge': P(4, ['merge'], pop(1, [18, 18], 0.15)),
  'git-fork': P(5, ['fork'], pop([0, 1], [12, 5.5], 0.15)),
  'git-compare': P(6, ['compare'], ...stagger([3, 5], { x: 1, y: 0 })),
  'code-review': P(4, ['inspect'], lift(ALL, [11.75, 11.75], 1)),
  'bug-fix': P(5, ['fix'], pop(4, [18.5, 18.07], 0.15)),
  'api-endpoint': P(3, ['ping'], pop(2, [12, 12], 0.2)),
  'webhook-hook': P(6, ['hook'], pop([3, 4, 5], [12, 11.5], 0.3)),
}
