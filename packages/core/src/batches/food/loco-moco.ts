// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'loco-moco': 'food',
  'meat-pie': 'food',
  lamington: 'food',
  kransekake: 'food',
}

export const recipes: Record<string, Recipe> = {
  'loco-moco': () => [
    path('M2.5 13L21.5 13C21 17.5 17 20.5 12 20.5S3 17.5 2.5 13Z'),
    path('M4.5 13C4 10.5 6 9 8 9.2C8 6 10 4.5 12.5 4.5S16.5 6.5 16.3 9.3C18.8 9.1 20 11 19.5 13'),
    path('M9 10.5A3 3 0 0 1 15 10.5C14 11.5 10 11.5 9 10.5Z'),
    path('M6 16L8 17.5'),
  ],
  'meat-pie': () => [
    path('M2.5 14.5L21.5 14.5L19 20A2 2 0 0 1 17.2 21.2L6.8 21.2A2 2 0 0 1 5 20Z'),
    path('M3.5 14.5C3.5 10 7 8 12 8S20.5 10 20.5 14.5'),
    path('M10 11L14 11'),
    path('M10 5.5C9.5 4.5 10.5 4 10 3'),
    path('M14 5.5C13.5 4.5 14.5 4 14 3'),
    path('M8 17L8 19'),
    path('M12 17L12 19'),
    path('M16 17L16 19'),
  ],
  lamington: (p) => [
    poly(
      [
        [3, 9],
        [9, 5],
        [21, 8],
        [15, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 9L3 16L15 19.5L21 15.5L21 8'),
    path('M15 12L15 19.5'),
    path('M3 12.5L15 16L21 12'),
    path('M8.5 8.5L9.5 8.2M13 7.5L14 7.8M15.5 9L16.5 8.7'),
  ],
  kransekake: (p) => [
    rect(9, 3, 6, 3, R(1.5, p, 1.5)),
    rect(7, 8, 10, 3, R(1.5, p, 1.5)),
    rect(5, 13, 14, 3, R(1.5, p, 1.5)),
    rect(3, 18, 18, 3, R(1.5, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'loco-moco': P(4, ['press'], press([1, 2], [12.02, 13], 1)),
  'meat-pie': P(8, ['boil'], rattle([3, 4], [12, 5.5], 0.8)),
  lamington: P(5, ['pop'], pop(ALL, [12, 19.5], 0.1)),
  kransekake: P(4, ['lift'], lift([0, 1, 2], [12, 16], 1)),
}
