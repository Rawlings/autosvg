// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lamp-ballast': 'industry',
  'cable-sheath-stripper': 'industry',
  bellows: 'industry',
  'sand-mold': 'industry',
  notcher: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'lamp-ballast': (p) => [
    rect(5, 7, 14, 10, R(1.5, p, 5)),
    path('M8 13C8.3 10 10.5 10 10.7 13C10.9 10 13.1 10 13.3 13C13.5 10 15.7 10 16 13'),
    path('M2.5 9.5L5 9.5'),
    path('M2.5 14.5L5 14.5'),
    path('M19 9.5L21.5 9.5'),
    path('M19 14.5L21.5 14.5'),
  ],
  'cable-sheath-stripper': (p) => [
    rect(2.5, 10.5, 10, 8, R(1.5, p, 4)),
    pline(
      [
        [12.5, 12.5],
        [15.5, 12.5],
        [21.5, 8],
      ],
      [0, 2, 0],
      p,
    ),
    path('M12.5 14.5L21.5 14.5'),
    pline(
      [
        [12.5, 16.5],
        [15.5, 16.5],
        [21.5, 21],
      ],
      [0, 2, 0],
      p,
    ),
    poly(
      [
        [8, 2.5],
        [14, 2.5],
        [11, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  bellows: (p) => [
    rect(3.5, 3, 17, 2.5, R(1, p, 1.25)),
    rect(3.5, 18.5, 17, 2.5, R(1, p, 1.25)),
    pline(
      [
        [8, 5.5],
        [5, 7.7],
        [8, 9.9],
        [5, 12],
        [8, 14.1],
        [5, 16.3],
        [8, 18.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [16, 5.5],
        [19, 7.7],
        [16, 9.9],
        [19, 12],
        [16, 14.1],
        [19, 16.3],
        [16, 18.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'sand-mold': (p) => [
    rect(3, 9, 18, 5.5, R(1, p, 2.75)),
    rect(3, 14.5, 18, 6, R(1, p, 3)),
    poly(
      [
        [7, 3.5],
        [13, 3.5],
        [11, 9],
        [9, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [15, 9],
        [15, 6],
        [18, 6],
        [18, 9],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  notcher: (p) => [
    path('M3 11h5l4 5 4-5h5v10H3z'),
    poly(
      [
        [8, 3],
        [16, 3],
        [16, 5.5],
        [12, 10.5],
        [8, 5.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lamp-ballast': P(6, ['hum'], rattle(ALL, [12, 12], 0.8)),
  'cable-sheath-stripper': P(5, ['cut'], press(4, [11, 7.89], 1.5)),
  bellows: P(
    4,
    ['pump'],
    on([0, 2, 3], [12, 18.5], pulse(1, { t: 0, w: 0.7, h: 0, y: 1, s: 0 })),
    on([2, 3], [12, 18.5], pulse(1, { t: 0.2, w: 0.6, h: -0.1 })),
  ),
  'sand-mold': P(4, ['pour'], lift(2, [10, 3.5], 1)),
  notcher: P(2, ['punch'], press(1, [12, 10.2], 1.5)),
}
