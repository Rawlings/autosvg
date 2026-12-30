// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'split-ring': 'industry',
  'threaded-rod': 'industry',
  'stud-bolt': 'industry',
  'grease-nipple': 'industry',
  'compression-spring': 'industry',
  'extension-spring': 'industry',
  'torsion-spring': 'industry',
  'shelf-bracket': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'split-ring': () => [path('M12 21A9 9 0 0 1 12 3A8 8 0 0 1 12 19A7 7 0 0 1 12 5C15 5 17 6.5 18 8.5')],
  'threaded-rod': (p) => [
    rect(9, 2.5, 6, 19, R(1, p, 3)),
    path('M7 7L17 5.5'),
    path('M7 11.5L17 10'),
    path('M7 16L17 14.5'),
    path('M7 20L17 18.5'),
  ],
  'stud-bolt': (p) => [
    rect(6, 5.5, 12, 4, R(1, p, 2)),
    rect(6, 14.5, 12, 4, R(1, p, 2)),
    pline(
      [
        [10, 5.5],
        [10, 2.5],
        [14, 2.5],
        [14, 5.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10 9.5L10 14.5'),
    path('M14 9.5L14 14.5'),
    pline(
      [
        [10, 18.5],
        [10, 21.5],
        [14, 21.5],
        [14, 18.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
  'grease-nipple': (p) => [
    round(12, 5, 2.5, p),
    poly(
      [
        [9, 7.5],
        [15, 7.5],
        [14, 11],
        [10, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(6.5, 11, 11, 4.5, R(1, p, 2.25)),
    pline(
      [
        [10, 15.5],
        [10, 21.5],
        [14, 21.5],
        [14, 15.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10 18.5L14 18.5'),
  ],
  'compression-spring': (p) => [
    pline(
      [
        [6, 3],
        [18, 3],
        [6, 7.5],
        [18, 9],
        [6, 13.5],
        [18, 15],
        [6, 19.5],
        [18, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'extension-spring': (p) => [
    path('M12 7C15.5 7 15.5 2.5 12 2.5C10.5 2.5 9.5 3.5 9.5 4.5'),
    pline(
      [
        [12, 7],
        [17, 8.5],
        [7, 11],
        [17, 13],
        [7, 15.5],
        [12, 17],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M12 17C8.5 17 8.5 21.5 12 21.5C13.5 21.5 14.5 20.5 14.5 19.5'),
  ],
  'torsion-spring': (p) => [
    round(9, 11.5, 6, p),
    round(9, 11.5, 2.5, p),
    path('M9 5.5L21 5.5'),
    path('M13.92 14.94L21 18.5'),
  ],
  'shelf-bracket': () => [path('M3 4L21 4'), path('M5 4L5 21'), path('M5 18L18 4')],
}

export const poses: Record<string, PoseSpec> = {
  'split-ring': P(1, ['turn'], swing(ALL, [11.5, 12], 30)),
  'threaded-rod': P(5, ['turn'], press(ALL, [12, 12], 1)),
  'stud-bolt': P(6, ['turn'], press(ALL, [12, 12], 1)),
  'grease-nipple': P(5, ['pop'], press(ALL, [12, 12], 1)),
  'compression-spring': P(1, ['press'], press(ALL, [12, 12], 1.2)),
  'extension-spring': P(3, ['lift'], press(ALL, [12, 12], -1)),
  'torsion-spring': P(4, ['press'], swing(2, [9, 11.5], 8)),
  'shelf-bracket': P(3, ['bounce'], rattle(ALL, [12, 4], 0.8)),
}
