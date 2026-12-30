// Batch 15: tools, optics, bathroom and a few things with a motor or wheels.
import { ALL, on, P, type PoseSpec, press, pulse, rattle, swing, wave, withStates } from '../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../recipe-kit.ts'

export const recipes: Record<string, Recipe> = {
  anvil: (p) => [
    path('M8 6h13v3c-3 0-5 1.5-5 4v1h-6v-1c0-1.5-1-2.5-2.5-2.5C5.5 10.5 3.5 8.5 3 6z'),
    pline(
      [
        [10, 14],
        [7.5, 18.5],
        [18.5, 18.5],
        [16, 14],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 6v4.5'),
  ],
  // the upright axe turned 45 degrees (pnpm geom)
  axe: () => [
    path(
      'M15.75 8.46l-1.27-1.27c-1.06-1.06-1.41-2.83-1.41-4.24c-2.83 0.71-6.01 3.89-6.72 6.72c1.41 0 3.18 0.35 4.24 1.41l1.27 1.27',
    ),
    path('M17.44 10.15l1.63 1.63l-3.89 3.89l-1.63-1.63'),
    path('M17.16 7.04l1.7 1.7l-12.37 12.37l-1.7-1.7z'),
  ],
  bathtub: (p) => {
    const r = R(3.5, p, 4.5)
    return [
      path('M3 12h18'),
      path(`M4.5 12v${6.5 - r}a${r} ${r} 0 0 0 ${r} ${r}h${15 - 2 * r}a${r} ${r} 0 0 0 ${r}-${r}V12`),
      path('M9.5 18.5l-1 2'),
      path('M14.5 18.5l1 2'),
      pline(
        [
          [6.5, 12],
          [6.5, 4],
          [11, 4],
          [11, 7],
        ],
        [0, 2, 2, 0],
        p,
      ),
      path('M9.5 7h3'),
    ]
  },
  binoculars: (p) => [
    round(7, 15, 4, p),
    round(17, 15, 4, p),
    pline(
      [
        [3, 15],
        [6, 7],
        [6, 4.5],
        [9.5, 4.5],
        [9.5, 7],
        [11, 15],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [13, 15],
        [14.5, 7],
        [14.5, 4.5],
        [18, 4.5],
        [18, 7],
        [21, 15],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M10.25 11h3.5'),
  ],
  blender: (p) => [
    poly(
      [
        [5, 5.5],
        [16, 5.5],
        [14, 14.5],
        [7, 14.5],
      ],
      [1, 1, 0, 0],
      p,
    ),
    pline(
      [
        [8.5, 5.5],
        [8.5, 3.5],
        [12.5, 3.5],
        [12.5, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8, 14.5],
        [5.5, 21],
        [15.5, 21],
        [14, 14.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    round(10.5, 18, 1, p),
    pline(
      [
        [15.67, 7],
        [18.5, 7],
        [18.5, 11.5],
        [14.67, 11.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M8.5 10.5l2 1.5l2-1.5M10.5 12v2.5'),
  ],
  'fire-extinguisher': (p) => [
    rect(10, 9, 7, 12, R(3, p, 3.5)),
    rect(11.5, 6, 4, 3, R(0.5, p, 1)),
    path('M13.5 6V3.5h5'),
    path('M11.5 7.5C8 7.5 6 9 6 12.5'),
    path('M6 12.5L4.5 17.5h3z'),
    path('M10 13.5h7'),
  ],
  microscope: (p) => [
    rect(8.5, 3, 3, 3, R(0.5, p, 1)),
    rect(7.5, 6, 5, 8, R(1, p, 2)),
    path('M10 14v2'),
    path('M6.5 17.5h7'),
    path('M4.5 21h15'),
    path('M12.5 8c4 0 6 3 6 6.5c0 3-1.5 5-4 6.5'),
  ],
  scooter: (p) => [round(6, 18, 3, p), round(18, 18, 3, p), path('M9 18h6'), path('M18 18L15.5 4'), path('M13 4h5')],
  telescope: (p) => [
    poly(
      [
        [5.31, 9.15],
        [17.99, 3.23],
        [19.69, 6.85],
        [7.01, 12.77],
      ],
      [0.5, 1, 1, 0.5],
      p,
    ),
    path('M6.16 10.96l-1.81 0.85'),
    path('M13 9.97L9.5 21'),
    path('M13 9.97L16.5 21'),
  ],
  toothbrush: (p) => [
    poly(
      [
        [18.32, 4.93],
        [20.08, 6.7],
        [5.95, 20.83],
        [4.18, 19.07],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.62 5.63L15.15 3.16'),
    path('M16.02 7.23l-2.47-2.47'),
    path('M14.43 8.82l-2.47-2.47'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  anvil: P(3, ['ring'], press(ALL, [12, 18.5], 1)),
  axe: P(3, ['chop'], on(ALL, [5.6, 20.2], wave(1, { n: 2, r: 12 }), pulse(1, { w: 0.5, y: 0.5 }))),
  bathtub: withStates(
    P(6, ['splash', 'full'], swing(ALL, [12, 20.5], 3)),
    ['full'],
    [{ d: 'M7.5 15.5c1.5-1 3-1 4.5 0s3 1 4.5 0', kind: 'draw' }],
  ),
  binoculars: P(5, ['scan'], rattle(ALL, [12, 19], 1)),
  blender: P(
    6,
    ['blend'],
    on([0, 1, 2, 4], [10.5, 21], wave(1, { n: 5, x: 0.8 })),
    on(3, [10.5, 18], wave(1, { n: 5, x: 0.8 }), pulse(1, { s: 0.3 })),
    on(5, [10.5, 14.5], wave(1, { n: 5, x: 0.8 }), wave(1, { n: 3, h: -0.6 })),
  ),
  'fire-extinguisher': P(
    6,
    ['squeeze'],
    on(2, [13.5, 3.5], pulse(1, { w: 0.5, r: 14 })),
    on([3, 4], [11.5, 7.5], wave(1, { t: 0.2, w: 0.8, n: 2, r: 8 })),
  ),
  microscope: P(6, ['focus'], on([0, 1, 2], [10, 14], wave(1, { n: 2, y: 1 }), pulse(1, { w: 0.5, y: 0.5 }))),
  scooter: P(5, ['wheelie'], on(ALL, [6, 21], pulse(1, { w: 0.7, r: -10 }), wave(1, { t: 0.5, w: 0.5, n: 2, x: 0.8 }))),
  telescope: P(4, ['aim'], on([0, 1], [13, 9.97], wave(1, { n: 1, r: 10 }), pulse(1, { w: 0.6, x: 0.3 }))),
  toothbrush: P(4, ['brush'], on(ALL, [12, 12], wave(1, { n: 3, x: 1.2, y: -1.2 }), pulse(1, { w: 0.5, r: 3 }))),
}
