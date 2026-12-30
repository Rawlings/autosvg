// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cheese-slicer': 'tools',
  'butter-knife': 'tools',
  'pastry-cutter': 'tools',
  'burger-press': 'tools',
  'ice-pop-mold': 'tools',
  'ice-cube-tray': 'tools',
  'lunch-box': 'tools',
  'thermos-flask': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'cheese-slicer': (p) => [
    poly(
      [
        [9.5, 11],
        [3.5, 2.5],
        [20.5, 2.5],
        [14.5, 11],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(7.5, 5, 9, 2.5, R(1.25, p, 1.25)),
    path('M12 11L12 13.5'),
    rect(10, 13.5, 4, 8, R(2, p, 2)),
  ],
  'butter-knife': (p) => [
    path(
      'M9.53 12.35L15.89 5.99C17.09 4.79 18.79 4.65 19.78 5.64S20.27 8.68 17.66 11.29C15.54 13.41 13.63 14.33 11.65 14.47Z',
    ),
    poly(
      [
        [9.53, 12.35],
        [12, 14.83],
        [6.34, 20.49],
        [3.87, 18.01],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'pastry-cutter': (p) => [
    path('M4.11 8.79C4 16 7.5 20.5 12 20.5S20 16 19.89 8.79'),
    path('M7.5 9c0 4.5 2 7.5 4.5 7.5S16.5 13.5 16.5 9'),
    rect(3, 3.5, 18, 5.5, R(2, p, 2.75)),
  ],
  'burger-press': (p) => [
    rect(10, 2.5, 4, 6, R(2, p, 2)),
    rect(4, 11, 16, 4, R(1.5, p, 2)),
    path('M12 8.5L12 11'),
    path('M4 19c0 1.5 1 2.5 2.5 2.5h11c1.5 0 2.5-1 2.5-2.5z'),
  ],
  'ice-pop-mold': () => [
    path('M4 10L8 10L8 17C8 18.1 7.1 19 6 19S4 18.1 4 17Z'),
    path('M10 10L14 10L14 17C14 18.1 13.1 19 12 19S10 18.1 10 17Z'),
    path('M16 10L20 10L20 17C20 18.1 19.1 19 18 19S16 18.1 16 17Z'),
    path('M2.5 10L21.5 10'),
    path('M6 5L6 10'),
    path('M12 5L12 10'),
    path('M18 5L18 10'),
  ],
  'ice-cube-tray': (p) => [
    poly(
      [
        [2.5, 8],
        [21.5, 8],
        [19.5, 17],
        [4.5, 17],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M8.5 8L9 17'),
    path('M15.5 8L15 17'),
    path('M3.5 12.5L20.5 12.5'),
  ],
  'lunch-box': () => [
    path('M3 20.5v-8c0-3.5 4-6 9-6s9 2.5 9 6v8z'),
    path('M9 6.8V4.5c0-1 .5-1.5 1.5-1.5h3c1 0 1.5.5 1.5 1.5v2.3'),
    path('M3 13.5L21 13.5'),
    path('M7.5 12L7.5 15.5'),
    path('M16.5 12L16.5 15.5'),
  ],
  'thermos-flask': (p) => [
    rect(6, 8, 10, 13.5, R(3, p, 5)),
    rect(7, 3, 8, 5, R(1.5, p, 2.5)),
    path('M16 11C19 11 19 17 16 17'),
    path('M9 12L9 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cheese-slicer': P(4, ['press'], press(ALL, [12, 2.5], 1)),
  'butter-knife': P(2, ['swing'], swing(ALL, [4.59, 19.76], 12)),
  'pastry-cutter': P(3, ['press'], press(ALL, [12, 20.5], 1.2)),
  'burger-press': P(4, ['press'], press([0, 1, 2], [12, 15], 2)),
  'ice-pop-mold': P(7, ['lift'], lift([4, 5, 6], [12, 10], 1.2)),
  'ice-cube-tray': P(4, ['rattle'], rattle(ALL, [12, 12.5], 1)),
  'lunch-box': P(5, ['swing'], swing(ALL, [12, 3], 8)),
  'thermos-flask': P(4, ['rattle'], rattle(ALL, [12.13, 21.5], 1)),
}
