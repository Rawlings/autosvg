// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'extension-pole': 'tools',
  'step-ladder': 'tools',
  'extension-ladder': 'tools',
  'platform-ladder': 'tools',
  'work-platform': 'tools',
  'paint-stirrer': 'tools',
  'paint-can': 'tools',
  'airless-sprayer': 'tools',
  'floor-sander': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'extension-pole': (p) => [
    poly(
      [
        [10.09, 11.79],
        [12.56, 14.27],
        [5.49, 21.34],
        [3.01, 18.86],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
    poly(
      [
        [11.15, 9.32],
        [14.68, 12.85],
        [12.91, 14.62],
        [9.38, 11.09],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [12.91, 11.09],
        [14.68, 9.32],
        [18.22, 12.85],
        [21.05, 10.03],
        [19.99, 8.96],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    poly(
      [
        [16.1, 2.95],
        [21.05, 7.9],
        [18.92, 10.03],
        [13.97, 5.08],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
  'step-ladder': () => [
    path('M5 21.5L10 3'),
    path('M14 3L19 21.5'),
    path('M8 3L16 3'),
    path('M8.8 7.5L11.5 7.5M7.4 12.5L11.5 12.5M6.1 17.5L11.5 17.5'),
    path('M11.5 3L11.5 17.5'),
  ],
  'extension-ladder': () => [
    path('M4.5 2.5L4.5 21.5'),
    path('M11.5 2.5L11.5 21.5'),
    path('M4.5 6L11.5 6M4.5 10L11.5 10M4.5 14L11.5 14M4.5 18L11.5 18'),
    path('M18 5L18 19'),
    path('M15.5 7.5L18 5L20.5 7.5'),
    path('M15.5 16.5L18 19L20.5 16.5'),
  ],
  'platform-ladder': (p) => [
    pline(
      [
        [17, 10],
        [17, 3],
        [11, 3],
      ],
      [0, 2.5, 0],
      p,
    ),
    path('M8 10L19 10'),
    path('M10 10L5 21.5'),
    path('M17 10L20 21.5'),
    path('M8.5 13.5L17.9 13.5'),
    path('M6.78 17.5L19 17.5'),
  ],
  'work-platform': (p) => [
    pline(
      [
        [4.5, 13],
        [4.5, 3],
        [19.5, 3],
        [19.5, 13],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M4.5 8L19.5 8'),
    rect(2.5, 13, 19, 3, R(1, p, 1.5)),
    path('M6 16L4 21.5'),
    path('M18 16L20 21.5'),
  ],
  'paint-stirrer': (p) => [
    pline(
      [
        [4.5, 11],
        [6, 21.5],
        [18, 21.5],
        [19.5, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 5.5L12 16.5'),
    rect(10.5, 2.5, 3, 3, R(0.5, p, 1.5)),
    path('M12 14C14.2 14 16 15.1 16 16.5S14.2 19 12 19S8 17.9 8 16.5S9.8 14 12 14Z'),
    path('M8 16.5L16 16.5'),
  ],
  'paint-can': (p) => [
    rect(5, 8, 14, 13.5, R(1.5, p, 6.75)),
    path('M6 8C6 1.5 18 1.5 18 8'),
    path('M5 11L9 11L9 14.5C9 16.5 12 16.5 12 14.5L12 11L19 11'),
  ],
  'airless-sprayer': (p) => [
    poly(
      [
        [3, 13.5],
        [11.5, 13.5],
        [10.5, 21.5],
        [4, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7.2 13.5L7.2 9C7.2 4 13.2 3 14.2 6'),
    poly(
      [
        [12.5, 6],
        [18, 6],
        [18, 10],
        [16.5, 10],
        [15.5, 13.5],
        [13, 13.5],
        [14, 10],
        [12.5, 10],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M21 3L21 5.5'),
    path('M21 9.5L21 12'),
  ],
  'floor-sander': (p) => [
    rect(3, 17.5, 14, 4, R(2, p, 2)),
    rect(5, 11, 8.5, 6.5, R(1.5, p, 3.25)),
    path('M10.5 11L16 3.5'),
    path('M13.5 2L18.5 5'),
    path('M13.5 7C17.5 8 21 11 21 14.5C21 18.5 15.5 18.5 15.5 14.5C15.5 13 14.7 12 13.25 11.67'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'extension-pole': P(4, ['stretch'], lift([1, 2, 3], [15.11, 8.99], -1)),
  'step-ladder': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'extension-ladder': P(6, ['stretch'], lift([3, 4, 5], [18, 12], -1)),
  'platform-ladder': P(6, ['rattle'], rattle(ALL, [12.5, 21.5], 0.8)),
  'work-platform': P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  'paint-stirrer': P(5, ['swing'], on([3, 4], [12, 16.5], wave(1, { n: 2, h: 0.2 }))),
  'paint-can': P(3, ['swing'], swing(1, [12, 8], -12)),
  'airless-sprayer': P(5, ['rattle'], rattle(2, [15.25, 9.75], 0.8)),
  'floor-sander': P(5, ['slide'], lift(ALL, [12, 11.75], 1)),
}
