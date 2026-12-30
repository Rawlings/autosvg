// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  scaffolding: 'tools',
  'paint-bucket': 'tools',
  paintbrush: 'tools',
  'caulk-gun': 'tools',
  'welding-mask': 'tools',
  'brick-wall': 'tools',
  'cinder-block': 'tools',
  'roof-truss': 'tools',
  blueprint: 'tools',
}

export const recipes: Record<string, Recipe> = {
  scaffolding: () => [
    path('M5 3L5 21'),
    path('M19 3L19 21'),
    path('M3 8L21 8'),
    path('M3 15L21 15'),
    path('M5 15L19 8'),
  ],
  'paint-bucket': (p) => [
    poly(
      [
        [10, 5.5],
        [17.5, 13],
        [10, 20.5],
        [2.5, 13],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.12 13L16.88 13'),
    path('M10 11.5L10 5.5C10 2.5 5.5 2.5 5.5 5.5L5.5 7.5'),
    path('M19.5 16C20.3 17.5 21 18.4 21 19.5C21 21.5 18 21.5 18 19.5C18 18.4 18.7 17.5 19.5 16Z'),
  ],
  paintbrush: (p) => [
    path('M13.5 9.88L18.45 4.93C20.22 3.16 22.34 5.28 20.57 7.05L15.62 12'),
    poly(
      [
        [12.09, 8.46],
        [17.04, 13.41],
        [14.21, 16.24],
        [9.26, 11.29],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.47 11.29C7.14 13.41 4.66 13.77 2.54 15.18C4.66 18.01 7.49 19.42 10.67 19.78L14.21 16.03'),
    path('M9.96 15.54L7.49 17.3'),
  ],
  'caulk-gun': (p) => [
    pline(
      [
        [6.5, 4],
        [6.5, 12],
        [16.5, 12],
        [16.5, 4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [16.5, 5.5],
        [22.5, 7],
        [16.5, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6.5 7L3.5 7'),
    path('M3.5 5L3.5 10.5'),
    pline(
      [
        [8, 12],
        [6, 20],
        [9.5, 20],
        [11.5, 12],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M14 12L12.5 16.5'),
    path('M6.5 5.5L16.5 5.5'),
    path('M6.5 8.5L16.5 8.5'),
  ],
  'welding-mask': (p) => [
    poly(
      [
        [5.5, 3],
        [18.5, 3],
        [19.5, 14],
        [15, 21],
        [9, 21],
        [4.5, 14],
      ],
      [2.5, 2.5, 2.5, 2.5, 2.5, 2.5],
      p,
    ),
    rect(7.5, 7.5, 9, 5, R(1, p, 2.5)),
    path('M5.04 8.03C2 8 2 12 4.69 11.97'),
    path('M18.96 8.03C22 8 22 12 19.31 11.97'),
  ],
  'brick-wall': (p) => [
    rect(3, 4, 18, 16, R(1.5, p, 8)),
    path('M3 9.33L21 9.33'),
    path('M3 14.67L21 14.67'),
    path('M12 4L12 9.33'),
    path('M8 9.33L8 14.67'),
    path('M16 14.67L16 20'),
  ],
  'cinder-block': (p) => [
    poly(
      [
        [3, 10],
        [17, 10],
        [17, 19],
        [3, 19],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.29 10.29L7 5L21 5L16.71 10.29'),
    path('M21 5L21 14L16.71 18.71'),
    rect(6, 12.5, 3, 4, R(1, p, 1.5)),
    rect(11, 12.5, 3, 4, R(1, p, 1.5)),
  ],
  'roof-truss': (p) => [
    poly(
      [
        [2, 17.5],
        [12, 6.5],
        [22, 17.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M12 6.98L12 17.5'),
    path('M7 17.5L7 12L12 17.5L17 12L17 17.5'),
  ],
  blueprint: (p) => [
    rect(6, 4, 15, 16, R(1.5, p, 7.5)),
    path('M7.5 4L6 4C2.5 4 2.5 9 6 9'),
    path('M9.5 9L17.5 9L17.5 16L9.5 16'),
    path('M9.5 13L13 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  scaffolding: P(5, ['rattle'], rattle(ALL, [12, 21], 0.9)),
  'paint-bucket': P(4, ['swing'], swing([0, 1, 2], [10, 11.56], 8)),
  paintbrush: P(4, ['swing'], swing(ALL, [21.24, 4.26], 8)),
  'caulk-gun': P(8, ['press'], press(5, [13.25, 12], 1)),
  'welding-mask': P(4, ['lift'], lift(ALL, [12, 12], 1.5)),
  'brick-wall': P(6, ['lift'], lift(ALL, [12, 20], 1), on(3, [12, 6.67], pulse(1, { t: 0.4, w: 0.5, y: -1 }))),
  'cinder-block': P(5, ['press'], press(ALL, [12, 5], 1.2)),
  'roof-truss': P(3, ['lift'], lift(ALL, [12, 12.24], 1.2)),
  blueprint: P(4, ['swing'], swing(ALL, [12.19, 12], 5)),
}
