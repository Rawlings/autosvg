// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paint-tube': 'design',
  'watercolor-set': 'design',
  'paint-palette-knife': 'design',
  'charcoal-stick': 'design',
  'pastel-box': 'design',
  'colored-pencil-set': 'design',
  'marker-pen': 'design',
  'calligraphy-nib': 'design',
  'ink-bottle': 'design',
  quill: 'design',
  sketchbook: 'design',
  'canvas-roll': 'design',
  'stretched-canvas': 'design',
  'printing-press': 'design',
  stencil: 'design',
  airbrush: 'design',
  'spray-paint-can': 'design',
  'mosaic-tile': 'design',
  'pottery-wheel': 'design',
}

export const recipes: Record<string, Recipe> = {
  'paint-tube': (p) => [
    poly(
      [
        [17.8, 3.37],
        [20.63, 6.2],
        [18.51, 8.32],
        [15.68, 5.49],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16.04, 5.84],
        [18.16, 7.96],
        [17.1, 12.56],
        [8.61, 21.05],
        [2.95, 15.39],
        [11.44, 6.9],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.43 12.91L11.09 18.57'),
  ],
  'watercolor-set': (p) => [
    rect(2.5, 9.5, 19, 11, R(2, p, 5.5)),
    round(7.5, 15, 2, p),
    round(12, 15, 0.5, p),
    round(16.5, 15, 2, p),
    path('M3.5 5.5L14 5.5'),
    path('M14 5.5C15.5 3 18.5 3.5 20.5 5.5C18.5 7.5 15.5 8 14 5.5Z'),
  ],
  'paint-palette-knife': (p) => [
    path('M19.22 4.78C19.57 7.96 17.45 11.5 13.56 13.27L10.73 10.44C12.5 6.55 16.04 4.43 19.22 4.78Z'),
    path('M12.15 11.85L10.03 13.97'),
    poly(
      [
        [8.96, 12.91],
        [11.44, 15.39],
        [6.49, 20.34],
        [4.01, 17.86],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'charcoal-stick': (p) => [
    poly(
      [
        [14, 3],
        [20, 6],
        [11, 18],
        [6, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12.59 5.55L17.66 9.12'),
    path('M3 21C6 19.5 9 22 12 20.5S17 20.5 20 20'),
  ],
  'pastel-box': (p) => [
    rect(3.5, 13.5, 17, 8, R(1.5, p, 4)),
    rect(5, 5, 3, 8.5, R(1, p, 1.5)),
    rect(10.5, 3, 3, 10.5, R(1, p, 1.5)),
    rect(16, 6.5, 3, 7, R(1, p, 1.5)),
  ],
  'colored-pencil-set': (p) => [
    rect(3.5, 13, 17, 8.5, R(1.5, p, 4.25)),
    poly(
      [
        [5, 13],
        [5, 6.5],
        [7, 2.5],
        [9, 6.5],
        [9, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 13],
        [10, 8.5],
        [12, 4.5],
        [14, 8.5],
        [14, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 13],
        [15, 6.5],
        [17, 2.5],
        [19, 6.5],
        [19, 13],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'marker-pen': (p) => [
    poly(
      [
        [12.85, 5.7],
        [17.8, 10.65],
        [8.26, 20.19],
        [3.31, 15.24],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13.91, 6.76],
        [16.04, 4.64],
        [20.63, 5.7],
        [16.74, 9.59],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.2 11.35L12.15 16.3'),
  ],
  'calligraphy-nib': (p) => [
    path(
      'M12 21C9.5 16.5 6.5 13.5 6.5 10C6.5 7.5 8.5 6.5 8.5 3.5L15.5 3.5C15.5 6.5 17.5 7.5 17.5 10C17.5 13.5 14.5 16.5 12 21Z',
    ),
    round(12, 11, 1.5, p),
    path('M12 12.5L12 21'),
  ],
  'ink-bottle': (p) => [
    rect(8, 3, 8, 4, R(1, p, 2)),
    poly(
      [
        [8.5, 7],
        [15.5, 7],
        [20, 11],
        [20, 21],
        [4, 21],
        [4, 11],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    rect(8, 12.5, 8, 5, R(1, p, 2.5)),
  ],
  quill: () => [path('M20.5 3.5C13 3 7 8 6.5 17C14.5 16.5 20 11.5 20.5 3.5Z'), path('M3 21.5L16 8')],
  sketchbook: (p) => [
    rect(5.5, 3, 15, 18, R(2, p, 7.5)),
    path('M3 7L8 7'),
    path('M3 12L8 12'),
    path('M3 17L8 17'),
    path('M10.5 15.5C11.5 11.5 13.5 7.5 15 9.5C16.5 12 12 15 14 16C15 16.5 16.5 15.5 17.5 14'),
  ],
  'canvas-roll': () => [
    path('M6.5 4L17.5 4A2.5 4 0 0 1 17.5 12L6.5 12'),
    path('M6.5 4A2.5 4 0 1 1 6.5 12A2.5 4 0 1 1 6.5 4Z'),
    path('M9 12L9 20.5L20 20.5L20 8'),
  ],
  'stretched-canvas': (p) => [
    rect(3, 6, 15, 15, R(1, p, 7.5)),
    pline(
      [
        [3.29, 6.29],
        [6, 3],
        [21, 3],
        [21, 18],
        [17.71, 20.71],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M17.71 6.29L20.85 3.15'),
    path('M3 17.5L7.5 12.5L11 16.5L13.5 14L18 18.5'),
  ],
  'printing-press': (p) => [
    pline(
      [
        [5, 21.5],
        [5, 3],
        [19, 3],
        [19, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 3L12 10'),
    path('M8 7L17 6'),
    rect(8, 10, 8, 3, R(0.5, p, 1.5)),
    path('M5 17L19 17'),
  ],
  stencil: (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M11 6.5L9.5 10.5L6.5 10.5L9 13.5L7.5 17.5L11 15.5'),
    path('M13 6.5L14.5 10.5L17.5 10.5L15 13.5L16.5 17.5L13 15.5'),
  ],
  airbrush: (p) => [
    path('M7 9L20 9A1 1 0 0 1 21 10L21 12A1 1 0 0 1 20 13L10 13Z'),
    poly(
      [
        [11.5, 4],
        [16.5, 4],
        [15.5, 9],
        [12.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M18.5 13L18.5 15.5C18.5 18.5 16.5 20.5 12.5 20.5'),
    dot(3.5, 8),
    dot(3.5, 13),
    dot(4.5, 17),
  ],
  'spray-paint-can': (p) => [
    rect(9, 9.5, 11, 12, R(2, p, 5.5)),
    path('M10.5 9.5C10.5 7 12 6 14.5 6S18.5 7 18.5 9.5'),
    rect(13, 3, 3, 3, R(0.5, p, 1.5)),
    dot(9, 4),
    dot(5, 3),
    dot(5, 7),
  ],
  'mosaic-tile': (p) => [
    poly(
      [
        [3, 3],
        [12, 3],
        [10, 10],
        [3, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15, 3],
        [21, 3],
        [21, 13],
        [13, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [3, 14],
        [10, 13],
        [12, 21],
        [3, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [13, 13],
        [21, 16],
        [21, 21],
        [15, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'pottery-wheel': (p) => [
    path(
      'M9.5 2.5L14.5 2.5C13.5 4.5 15 5.5 16 7C17.5 9.5 16 12 14.5 13L9.5 13C8 12 6.5 9.5 8 7C9 5.5 10.5 4.5 9.5 2.5Z',
    ),
    rect(3, 13, 18, 3.5, R(1.5, p, 1.75)),
    path('M9 16.5L7.5 21.5L16.5 21.5L15 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paint-tube': P(3, ['press'], press(ALL, [11.89, 12.11], 0.9)),
  'watercolor-set': P(6, ['swing'], swing([4, 5], [3.5, 5.5], -8)),
  'paint-palette-knife': P(3, ['swing'], swing(ALL, [4.63, 19.72], 10)),
  'charcoal-stick': P(3, ['swing'], swing([0, 1], [6, 17.5], 8)),
  'pastel-box': P(4, ['lift'], lift(2, [12, 13.5], 1.5)),
  'colored-pencil-set': P(4, ['lift'], lift(2, [12, 13], 1.5)),
  'marker-pen': P(3, ['swing'], swing(ALL, [3.93, 19.57], 8)),
  'calligraphy-nib': P(3, ['press'], press(ALL, [12, 3.5], 1)),
  'ink-bottle': P(3, ['lift'], lift(0, [12, 5], 1.2)),
  quill: P(2, ['swing'], swing(ALL, [3, 21], 8)),
  sketchbook: P(5, ['swing'], swing(ALL, [11.75, 12], 4)),
  'canvas-roll': P(3, ['lift'], lift(2, [14.5, 8], 1)),
  'stretched-canvas': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'printing-press': P(5, ['press'], press([1, 3], [12, 3], 2)),
  stencil: P(3, ['pop'], pop([1, 2], [12, 12], 0.12)),
  airbrush: P(6, ['press'], lift([0, 1, 2], [14, 12.25], 0.8)),
  'spray-paint-can': P(6, ['rattle'], rattle([0, 1, 2], [14.5, 12.25], 0.8)),
  'mosaic-tile': P(4, ['pop'], pop(1, [17.11, 7.78], 0.12)),
  'pottery-wheel': P(3, ['rattle'], rattle(0, [12, 13], 0.9)),
}
