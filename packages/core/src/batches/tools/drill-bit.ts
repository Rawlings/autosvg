// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drill-bit': 'tools',
  'step-drill-bit': 'tools',
  reamer: 'tools',
  'end-mill': 'tools',
  'lathe-tool-bit': 'tools',
  collet: 'tools',
  'chuck-key': 'tools',
  'height-gauge': 'tools',
  'feeler-gauge': 'tools',
  'bore-gauge': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'drill-bit': (p) => [
    rect(10, 2.5, 4, 5, R(0.5, p, 2)),
    poly(
      [
        [8.5, 7.5],
        [15.5, 7.5],
        [15.5, 18],
        [12, 21.5],
        [8.5, 18],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M8.5 12.5L15.5 9'),
    path('M8.5 17.5L15.5 14'),
  ],
  'step-drill-bit': (p) => [
    poly(
      [
        [10, 2.5],
        [14, 2.5],
        [14, 6],
        [18, 6],
        [18, 10],
        [16, 10],
        [16, 14],
        [14, 14],
        [14, 18],
        [12, 21.5],
        [10, 18],
        [10, 14],
        [8, 14],
        [8, 10],
        [6, 10],
        [6, 6],
        [10, 6],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  reamer: (p) => [
    rect(10, 2.5, 4, 4, R(0.5, p, 2)),
    rect(8, 6.5, 8, 15, R(1.5, p, 4)),
    path('M10.75 9.5L10.75 18.5'),
    path('M13.25 9.5L13.25 18.5'),
  ],
  'end-mill': (p) => [
    rect(8, 2.5, 8, 9, R(1, p, 4)),
    rect(8, 11.5, 8, 10, R(0.5, p, 4)),
    path('M8 17L16 12'),
    path('M8.15 21.35L16 16.5'),
  ],
  'lathe-tool-bit': (p) => [
    round(8, 10, 5.5, p),
    dot(8, 10),
    path('M12 13.5L21.5 13.5L21.5 19.5L16 19.5Z'),
    path('M16.5 13.5L19 19.5'),
  ],
  collet: (p) => [
    poly(
      [
        [7, 3],
        [17, 3],
        [19, 8],
        [16, 21],
        [8, 21],
        [5, 8],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5 8L19 8'),
    path('M10 21L10 12'),
    path('M14 21L14 12'),
  ],
  'chuck-key': () => [
    path('M4 4.5L20 4.5'),
    path('M4 3L4 6'),
    path('M20 3L20 6'),
    path('M12 4.5L12 13'),
    path('M9 13L15 13L17.5 18L15.5 17L13.75 19L12 17L10.25 19L8.5 17L6.5 18Z'),
    path('M12 17L12 21.5'),
  ],
  'height-gauge': (p) => [
    rect(4, 18, 16, 3.5, R(1, p, 1.75)),
    path('M8.5 18L8.5 2.5'),
    rect(5.5, 8, 6, 5, R(1, p, 2.5)),
    path('M11.5 10.5L19 10.5L19 13.5'),
  ],
  'feeler-gauge': (p) => [
    round(7, 17, 4.5, p),
    path('M5.5 12.8V4.5c0-2.7 3-2.7 3 0v8.3'),
    path('M8.91 12.97L14.78 7.1C16.69 5.19 18.81 7.31 16.9 9.22L11.03 15.09'),
    path('M11.15 15.35L19.44 15.06C22.14 14.97 22.24 17.97 19.54 18.06L11.25 18.35'),
    dot(7, 17),
  ],
  'bore-gauge': (p) => [
    round(12, 7, 4.5, p),
    path('M12 7L13.8 5.2'),
    path('M12 11.5L12 17.5'),
    rect(9.5, 17.5, 5, 4, R(1, p, 2)),
    path('M5 19.5L9.5 19.5'),
    path('M14.5 19.5L19 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drill-bit': P(4, ['drill'], rattle(ALL, [12, 11.79], 0.8)),
  'step-drill-bit': P(1, ['drill'], press(ALL, [12, 2.5], 1)),
  reamer: P(4, ['turn'], rattle(ALL, [12, 12], 0.8)),
  'end-mill': P(4, ['mill'], rattle(ALL, [12, 12], 0.8)),
  'lathe-tool-bit': P(4, ['cut'], press([2, 3], [12, 16.5], 1)),
  collet: P(4, ['clamp'], pop(ALL, [12, 12], 0.1)),
  'chuck-key': P(6, ['turn'], swing(ALL, [12, 12.25], 10)),
  'height-gauge': P(4, ['slide'], lift([2, 3], [12.25, 10.75], 1.5)),
  'feeler-gauge': P(5, ['fan'], swing([2, 3], [8.91, 18.35], 6)),
  'bore-gauge': P(6, ['measure'], press([4, 5], [12, 19.5], 0.8)),
}
