// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  easel: 'design',
  'canvas-stretcher': 'design',
  'palette-knife': 'design',
  'drawing-mannequin': 'design',
  'hand-model': 'design',
  'quill-pen': 'design',
  'calligraphy-brush': 'design',
  'ink-stone': 'design',
  'seal-stamp-chop': 'design',
  'fixative-spray': 'design',
}

export const recipes: Record<string, Recipe> = {
  easel: (p) => [
    rect(5.5, 5, 13, 9.5, R(1, p, 4.75)),
    path('M12 2.5L12 5'),
    path('M3.5 14.5L20.5 14.5'),
    path('M7.5 14.5L5 21.5'),
    path('M16.5 14.5L19 21.5'),
    path('M12 14.5L12 19'),
  ],
  'canvas-stretcher': (p) => [
    rect(3.5, 3.5, 17, 17, R(1.5, p, 8.5)),
    rect(7.5, 7.5, 9, 9, 0),
    path('M3.94 3.94L7.5 7.5'),
    path('M20.06 3.94L16.5 7.5'),
    path('M3.94 20.06L7.5 16.5'),
    path('M20.06 20.06L16.5 16.5'),
  ],
  'palette-knife': () => [
    path(
      'M18.57 3.93C18.92 5.7 17.51 9.94 15.74 11.71C14.33 13.12 11.85 12.77 10.44 12.06C9.73 10.65 9.38 8.17 10.79 6.76C12.56 4.99 16.8 3.58 18.57 3.93Z',
    ),
    path('M10.44 12.06L9.38 13.12L9.73 15.6L9.03 16.3'),
    path('M7.96 15.24C7.96 15.24 10.09 17.36 10.09 17.36L7.61 19.84C6.2 21.25 4.08 19.13 5.49 17.72Z'),
  ],
  'drawing-mannequin': (p) => [
    round(12, 4.5, 2, p),
    poly(
      [
        [8.5, 9],
        [15.5, 9],
        [13.5, 14],
        [10.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.03 9.68L5.5 12.5L5 16.5'),
    path('M14.97 9.68L19 10.5L20 6.5'),
    path('M11 14L8.5 17.5L9 21.5'),
    path('M13 14L15.5 17.5L15 21.5'),
  ],
  'hand-model': () => [
    path(
      'M7 13L7 7C7 5.3 9.5 5.3 9.5 7L9.5 11L9.5 4.5C9.5 2.8 12 2.8 12 4.5L12 11L12 5.5C12 3.8 14.5 3.8 14.5 5.5L14.5 12L16 10.5C17.3 9.3 19.2 11.2 18 12.5L14 16.5L8.5 16.5C7.5 15.5 7 14.5 7 13Z',
    ),
    path('M11 16.5L11 21'),
    path('M6 21L16 21'),
  ],
  'quill-pen': () => [
    path('M20.5 3C13 4 7.5 9 7.5 16.5C15 16.5 20 11 20.5 3z'),
    path('M3.5 20.5L14.5 9.5'),
    path('M11 20.5L19 20.5'),
  ],
  'calligraphy-brush': (p) => [
    round(18.5, 5.5, 1, p),
    poly(
      [
        [17.3, 5.28],
        [18.72, 6.7],
        [11.29, 14.12],
        [9.88, 12.71],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.17, 12],
        [12, 14.83],
        [10.23, 16.6],
        [7.4, 13.77],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.61 13.77C4.58 14.47 5.28 16.6 4.22 19.78C7.4 18.72 9.53 19.42 10.23 16.39'),
  ],
  'ink-stone': (p) => [
    rect(2.5, 13.5, 18, 7, R(2, p, 3.5)),
    path('M5.5 13.5C5.5 18 12.5 18 12.5 13.5'),
    poly(
      [
        [17.55, 3.28],
        [21.45, 5.53],
        [16.2, 14.63],
        [12.3, 12.38],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'seal-stamp-chop': (p) => [
    round(7.5, 6, 3, p),
    rect(4, 9, 7, 12, R(1, p, 3.5)),
    path('M4 17L11 17'),
    rect(13.5, 13.5, 7.5, 7.5, R(1, p, 3.75)),
    path('M15.5 16H19M15.5 18.5H19M17.25 16V18.5'),
  ],
  'fixative-spray': (p) => [
    rect(2.5, 9.5, 7.5, 12, R(2, p, 3.75)),
    rect(4.5, 6, 3.5, 3.5, R(0.5, p, 1.75)),
    dot(11.5, 5),
    dot(13.5, 3.5),
    dot(14, 6.5),
    path('M13.5 10H18.5L21.5 13V21.5H13.5z'),
    pline(
      [
        [15.5, 17.5],
        [17, 15.5],
        [18, 17.5],
        [19.5, 16],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  easel: P(6, ['swing'], swing(ALL, [12, 21.5], 3)),
  'canvas-stretcher': P(6, ['press'], pop(ALL, [12, 12], 0.08)),
  'palette-knife': P(3, ['swing'], swing(ALL, [11.82, 12.09], 8)),
  'drawing-mannequin': P(6, ['wave'], swing(3, [15.5, 9.5], 10)),
  'hand-model': P(3, ['swing'], swing(0, [11, 16.5], 8)),
  'quill-pen': P(3, ['write'], swing([0, 1], [3.5, 20.5], 8)),
  'calligraphy-brush': P(4, ['write'], swing(ALL, [4.22, 19.78], 8)),
  'ink-stone': P(3, ['grind'], rattle(2, [16.88, 8.96], 1)),
  'seal-stamp-chop': P(5, ['stamp'], press([0, 1, 2], [7.5, 21], 1.5)),
  'fixative-spray': P(7, ['spray'], pop([2, 3, 4], [6, 6], 0.2)),
}
