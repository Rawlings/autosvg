// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, rattle, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'push-broom': 'home',
  'whisk-broom': 'home',
  'carpet-beater': 'home',
  'rubber-glove': 'home',
  'bottle-brush': 'home',
  'pipe-brush': 'home',
  'lint-brush': 'home',
  'detergent-bottle': 'home',
  'detergent-pod': 'home',
  'powder-box': 'home',
}

export const recipes: Record<string, Recipe> = {
  'push-broom': (p) => [
    path('M12 2.5L12 15'),
    path('M12 10L7.5 15'),
    path('M12 10L16.5 15'),
    rect(2.5, 15, 19, 3.5, R(1, p, 1.75)),
    path('M4.5 18.5L3.8 21.5M8.2 18.5L7.9 21.5M12 18.5L12 21.5M15.8 18.5L16.1 21.5M19.5 18.5L20.2 21.5'),
  ],
  'whisk-broom': (p) => [
    rect(10, 2.5, 4, 6, R(2, p, 2)),
    rect(7.5, 8.5, 9, 3.5, R(1, p, 1.75)),
    poly(
      [
        [7.5, 12],
        [16.5, 12],
        [20.5, 21.5],
        [3.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.3 14.5L9 21.5'),
    path('M13.7 14.5L15 21.5'),
  ],
  'carpet-beater': () => [
    path('M12 14C7 14 2.5 11 3.5 7.5S9.5 3.5 12 8C14.5 3.5 19.5 4 20.5 7.5S17 14 12 14Z'),
    path('M12 14C7.5 10.5 8 2.5 12 2.5S16.5 10.5 12 14Z'),
    path('M12 14L12 21.5'),
  ],
  'rubber-glove': () => [
    path(
      'M8.5 21.5L8.5 16L5 12.5C3.7 11.2 5.8 9.2 7.3 10.5L9 12L9 5.5C9 3.8 11.5 3.8 11.5 5.5L11.5 11L11.5 3.8C11.5 2.1 14.2 2.1 14.2 3.8L14.2 11L14.2 4.8C14.2 3.1 16.8 3.1 16.8 4.8L16.8 11.5L16.8 7.3C16.8 5.6 19.5 5.6 19.5 7.3L19.5 14C19.5 16.5 18 17.5 18 19L18 21.5Z',
    ),
    path('M8.5 18.5L18 18.5'),
  ],
  'bottle-brush': (p) => [
    path('M12 2.5L12 17.5'),
    path('M9.8 4L14.2 4M8 7L16 7M7.5 10L16.5 10M8 13L16 13'),
    round(12, 19.5, 2, p),
  ],
  'pipe-brush': (p) => [
    path('M4.5 16.5C4 9.5 6 7.5 10 7.5L21.5 7.5'),
    path('M11.5 4L11.5 11M14.2 4L14.2 11M16.9 4L16.9 11M19.6 4L19.6 11'),
    round(4.5, 18.5, 2, p),
  ],
  'lint-brush': (p) => [
    rect(3.5, 3, 15, 8.5, R(2.5, p, 4.25)),
    pline(
      [
        [18.5, 7],
        [21, 7],
        [21, 13.5],
        [11, 13.5],
        [11, 15.5],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(9.5, 15.5, 3, 6, R(1.5, p, 1.5)),
    dot(8, 6),
    dot(13.5, 8.5),
    dot(14.5, 5.5),
  ],
  'detergent-bottle': (p) => [
    path(
      'M5.5 19.5L5.5 10.5C5.5 8.5 7.5 7.5 8.5 6.5L14.5 6.5C16 7.5 18.5 9 18.5 11.5L18.5 19.5C18.5 20.7 17.7 21.5 16.5 21.5L7.5 21.5C6.3 21.5 5.5 20.7 5.5 19.5Z',
    ),
    rect(8.5, 2.5, 6, 4, R(1, p, 2)),
    path('M14 10.5C16 10.8 16.5 12 16.5 13.5L16.5 16L14 16Z'),
    round(10, 15.5, 2.5, p),
  ],
  'detergent-pod': () => [
    path('M3.5 3.5C8 5.5 16 5.5 20.5 3.5C18.5 8 18.5 16 20.5 20.5C16 18.5 8 18.5 3.5 20.5C5.5 16 5.5 8 3.5 3.5Z'),
    path('M12 12C11.5 9 13.5 7 16.5 7.5'),
    path('M12 12C15 13 15.5 15.5 14 17.5'),
    path('M12 12C9.5 14 7 13.5 6.5 10.5'),
  ],
  'powder-box': (p) => [
    poly(
      [
        [3, 6.5],
        [15.5, 6.5],
        [15.5, 21.5],
        [3, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [3.29, 6.79],
        [6, 2.5],
        [18.5, 2.5],
        [15.21, 6.79],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [5.8, 12.5],
        [8, 11],
        [10.5, 11],
        [12.7, 12.5],
        [11.7, 14.5],
        [11.2, 14.2],
        [11.2, 17.5],
        [7.3, 17.5],
        [7.3, 14.2],
        [6.8, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(18.5, 12),
    dot(20.5, 16),
    dot(18.5, 19.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'push-broom': P(5, ['swing'], swing(ALL, [12, 2.5], 8)),
  'whisk-broom': P(5, ['swing'], swing(ALL, [12, 2.5], 10)),
  'carpet-beater': P(3, ['swing'], swing(ALL, [12, 21.5], 10)),
  'rubber-glove': P(2, ['swing'], swing(ALL, [12.05, 21.5], 8)),
  'bottle-brush': P(3, ['rattle'], rattle(ALL, [12, 12], 1)),
  'pipe-brush': P(3, ['rattle'], rattle(1, [15.55, 7.5], 1.2)),
  'lint-brush': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 1)),
  'detergent-bottle': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'detergent-pod': P(
    4,
    ['spin'],
    on([1, 2, 3], [12, 12], wave(1, { n: 2, r: 14 })),
    on(0, [12, 12], pulse(1, { t: 0.4, w: 0.6, s: 0.05 })),
  ),
  'powder-box': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8), ...stagger([3, 4, 5], { x: 0, y: 1.2 })),
}
