// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'function-symbol': 'code',
  'variable-box': 'code',
  'lambda-symbol': 'code',
  'hashtag-code': 'code',
  semicolon: 'code',
  'command-prompt': 'code',
  'script-file': 'code',
  'binary-code': 'code',
  'database-table': 'code',
  'database-cylinder-stack': 'code',
}

export const recipes: Record<string, Recipe> = {
  'function-symbol': () => [
    path('M12 5C10 4.2 8.9 5.3 8.5 7.5L6.7 17C6.3 19.2 5.2 20.3 3.2 19.5'),
    path('M5 11L11.5 11'),
    path('M14 11L20.5 18.5'),
    path('M20.5 11L14 18.5'),
  ],
  'variable-box': (p) => [
    rect(3, 3, 18, 18, R(3, p, 9)),
    path('M9 7.5c-2.2 2.7-2.2 6.3 0 9'),
    path('M15 7.5c2.2 2.7 2.2 6.3 0 9'),
    path('M10.5 10L13.5 14'),
    path('M13.5 10L10.5 14'),
  ],
  'lambda-symbol': () => [path('M6 3.5h1.5c1.4 0 2.3.8 2.9 2.2l5.6 13c.6 1.4 1.3 1.8 3 1.8'), path('M11.5 8.5L5 20.5')],
  'hashtag-code': (p) => [
    pline(
      [
        [6.5, 6.5],
        [2.5, 12],
        [6.5, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [17.5, 6.5],
        [21.5, 12],
        [17.5, 17.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M11 7.5L9.5 16.5'),
    path('M14.5 7.5L13 16.5'),
    path('M8 10L16 10'),
    path('M7.5 14L15.5 14'),
  ],
  semicolon: (p) => [
    round(12, 6, 2.5, p),
    path(
      'M12 12C13.6 12 14.75 13.15 14.75 14.75C14.75 17.55 12.75 19.85 10 21C11.2 20 12 18.8 12.1 17.45C10.6 17.45 9.5 16.3 9.5 14.75S10.55 12 12 12Z',
    ),
  ],
  'command-prompt': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M3 8.5L21 8.5'),
    pline(
      [
        [7, 11.5],
        [9.5, 14],
        [7, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12 16.5L16 16.5'),
  ],
  'script-file': (p) => [
    path('M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8z'),
    path('M14 3v3.5A1.5 1.5 0 0 0 15.5 8H19'),
    pline(
      [
        [8.5, 11.5],
        [11, 14],
        [8.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M12.5 16.5L15.5 16.5'),
  ],
  'binary-code': (p) => [
    rect(4.5, 3.5, 5, 7, R(2.5, p, 2.5)),
    path('M14 5L16.5 3.5L16.5 10.5'),
    path('M4.5 15L7 13.5L7 20.5'),
    rect(14, 13.5, 5, 7, R(2.5, p, 2.5)),
  ],
  'database-table': (p) => [
    rect(3, 4, 18, 16, R(2.5, p, 8)),
    path('M3 9L21 9'),
    path('M3 14.5L21 14.5'),
    path('M9 9L9 20'),
  ],
  'database-cylinder-stack': () => [
    path('M4 5.5C4 4.1 7.6 3 12 3s8 1.1 8 2.5S16.4 8 12 8 4 6.9 4 5.5z'),
    path('M4 5.5v3C4 9.9 7.6 11 12 11s8-1.1 8-2.5v-3'),
    path('M4 15.5c0-1.4 3.6-2.5 8-2.5s8 1.1 8 2.5S16.4 18 12 18s-8-1.1-8-2.5z'),
    path('M4 15.5v3C4 19.9 7.6 21 12 21s8-1.1 8-2.5v-3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'function-symbol': P(4, ['draw'], lift([2, 3], [17.25, 14.75], 0.8)),
  'variable-box': P(5, ['pop'], pop([3, 4], [12, 12], 0.15)),
  'lambda-symbol': P(2, ['swing'], swing(ALL, [12, 20.5], 6)),
  'hashtag-code': P(6, ['lift'], lift([0, 1], [12, 12], 0.8)),
  semicolon: P(2, ['lift'], lift(ALL, [12.13, 21], 1)),
  'command-prompt': P(4, ['type'], press(3, [14, 16.5], 0.8)),
  'script-file': P(4, ['type'], lift(2, [9.54, 14], 0.8)),
  'binary-code': P(4, ['lift'], lift([1, 2], [10.5, 12], 0.9)),
  'database-table': P(4, ['stack'], pop(1, [12, 9], 0.06)),
  'database-cylinder-stack': P(4, ['stack'], lift([0, 1], [12, 7], 0.9)),
}
