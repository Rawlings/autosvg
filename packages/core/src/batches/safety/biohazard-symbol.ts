// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'biohazard-symbol': 'safety',
  'safety-shower': 'safety',
  'face-shield': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'biohazard-symbol': () => [
    path(
      'M14.73 3.31C16.58 4.52 17.42 6.80 16.79 8.92C16.16 11.05 14.21 12.50 12.00 12.50C9.79 12.50 7.84 11.05 7.21 8.92C6.58 6.80 7.42 4.52 9.27 3.31C8.12 4.74 8.27 6.82 9.62 8.06C10.96 9.31 13.04 9.31 14.38 8.06C15.73 6.82 15.88 4.74 14.73 3.31z',
    ),
    path(
      'M2.68 14.73C2.80 12.52 4.35 10.65 6.51 10.14C8.66 9.62 10.89 10.58 12.00 12.50C13.11 14.42 12.82 16.83 11.30 18.44C9.78 20.05 7.38 20.46 5.41 19.46C7.22 19.74 8.94 18.57 9.35 16.78C9.76 14.99 8.72 13.19 6.97 12.65C5.21 12.12 3.34 13.02 2.68 14.73z',
    ),
    path(
      'M18.59 19.46C16.62 20.46 14.22 20.05 12.70 18.44C11.18 16.83 10.89 14.42 12.00 12.50C13.11 10.58 15.34 9.62 17.49 10.14C19.65 10.65 21.20 12.52 21.32 14.73C20.66 13.02 18.79 12.12 17.03 12.65C15.28 13.19 14.24 14.99 14.65 16.78C15.06 18.57 16.78 19.74 18.59 19.46z',
    ),
  ],
  'safety-shower': (p) => [
    pline(
      [
        [3.5, 21.5],
        [3.5, 3.5],
        [16, 3.5],
        [16, 7],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M11.5 11.5C11.5 5.5 20.5 5.5 20.5 11.5Z'),
    path('M7.5 3.5L7.5 12.97'),
    poly(
      [
        [7.5, 12.5],
        [9.3, 15.5],
        [5.7, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    dot(13, 15),
    dot(19, 15),
    dot(16, 18.5),
  ],
  'face-shield': () => [
    path(
      'M7 21.5L7 17.5C4.8 16 3.5 13.5 3.5 10.5C3.5 6.2 6.8 3 11 3C13.8 3 16 4.8 16 7.5L16 11C16 12.2 17.5 13.5 17.5 14.5L16 14.5L16 16C16 17.2 15 18 13.5 18L12.5 18L12.5 21.5',
    ),
    path('M3.8 8.5L19 8.5'),
    path('M19 8.5C21.5 11.5 21.5 16.5 19 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'biohazard-symbol': P(3, ['alert'], pop(ALL, [12, 12.5], 0.08)),
  'safety-shower': P(7, ['pull'], lift([2, 3], [7.5, 9.5], -1.5), ...stagger([4, 5, 6], { x: 0, y: 1.2 })),
  'face-shield': P(3, ['flip'], swing([1, 2], [4, 8.5], -10)),
}
