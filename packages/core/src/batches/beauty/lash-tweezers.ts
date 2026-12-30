// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lash-tweezers': 'beauty',
  'kohl-pencil': 'beauty',
  'cuticle-pusher': 'beauty',
  'hair-clip': 'beauty',
  'clipper-guard': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'lash-tweezers': () => [path('M8 20.5L11 17 9 8c-.5-3 .8-4.5 3-4.5s3.5 1.5 3 4.5l-2 9 3 3.5')],
  'kohl-pencil': (p) => [
    poly(
      [
        [8, 12],
        [16.5, 3.5],
        [20.5, 7.5],
        [12, 16],
        [6, 18],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M14 6L18 10'),
    path('M3.5 20.5c4-1.5 9 1.5 17-1'),
  ],
  'cuticle-pusher': (p) => [
    path('M13.06 8.82C13.06 6.7 16.6 2.45 19.07 4.93S17.3 10.94 15.18 10.94Z'),
    poly(
      [
        [12.71, 8.46],
        [15.54, 11.29],
        [9.17, 17.66],
        [6.34, 14.83],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.76 16.24L4.58 19.42'),
  ],
  'hair-clip': (p) => [
    path(
      'M18.72 5.28C20.84 7.4 20.49 9.88 18.15 11.79L8.82 19.42C6.7 21.12 2.88 17.3 4.58 15.18L12.21 5.85C14.12 3.51 16.6 3.16 18.72 5.28Z',
    ),
    path('M15.89 8.11L8.82 15.18'),
    round(7.050252531694168, 16.949747468305834, 0.5, p),
  ],
  'clipper-guard': (p) => [
    poly(
      [
        [3.5, 19.5],
        [3.5, 10],
        [6, 4.5],
        [8, 10],
        [10, 4.5],
        [12, 10],
        [14, 4.5],
        [16, 10],
        [18, 4.5],
        [20.5, 10],
        [20.5, 19.5],
        [17, 19.5],
        [17, 15],
        [7, 15],
        [7, 19.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lash-tweezers': P(1, ['press'], press(ALL, [12, 3.5], 0.8)),
  'kohl-pencil': P(3, ['swing'], swing([0, 1], [6, 18], 8)),
  'cuticle-pusher': P(3, ['press'], lift(ALL, [12.2, 11.8], 1)),
  'hair-clip': P(3, ['press'], press(ALL, [12.14, 11.86], 0.9)),
  'clipper-guard': P(1, ['rattle'], rattle(ALL, [12, 12.41], 0.9)),
}
