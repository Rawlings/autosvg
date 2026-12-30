// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { dot, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paint-tray': 'tools',
  'paint-scraper': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'paint-tray': (p) => [
    rect(4, 3, 12, 5, R(1.5, p, 2.5)),
    pline(
      [
        [16, 5.5],
        [19, 5.5],
        [19, 9.5],
        [10, 10],
        [10, 12],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    poly(
      [
        [3, 13.5],
        [21, 13.5],
        [21, 16],
        [12, 20.5],
        [4.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'paint-scraper': (p) => [
    poly(
      [
        [12.97, 2.54],
        [21.46, 11.03],
        [18.99, 13.5],
        [10.5, 5.01],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [12.27, 6.78],
        [17.22, 11.73],
        [12.62, 12.79],
        [11.21, 11.38],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10.5, 10.67],
        [13.33, 13.5],
        [4.49, 22.34],
        [1.66, 19.51],
      ],
      [2, 2, 2, 2],
      p,
    ),
    dot(5.2, 18.8),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paint-tray': P(3, ['slide'], lift([0, 1], [11.5, 7.5], -1)),
  'paint-scraper': P(4, ['press'], lift(ALL, [11.87, 12.13], -1)),
}
