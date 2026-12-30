// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bull-figure': 'charts',
  'ticker-board': 'charts',
  'trading-screens': 'charts',
  'waterfall-chart': 'charts',
  'bubble-chart': 'charts',
}

export const recipes: Record<string, Recipe> = {
  'bull-figure': () => [
    path('M8.5 8.5C5 9 3 7 3.5 3.5'),
    path('M15.5 8.5C19 9 21 7 20.5 3.5'),
    path(
      'M8.5 8.5C10.5 7.5 13.5 7.5 15.5 8.5C17 10.5 16.7 13 15.5 15.5L14.5 18.5C14 20.5 13 21.5 12 21.5S10 20.5 9.5 18.5L8.5 15.5C7.3 13 7 10.5 8.5 8.5Z',
    ),
    dot(10, 12),
    dot(14, 12),
    path('M10.5 17L13.5 17'),
  ],
  'ticker-board': (p) => [
    rect(2.5, 5.5, 19, 13, R(2, p, 6.5)),
    path('M2.5 10L21.5 10'),
    path('M6 15.5L7.5 13L9 15.5Z'),
    path('M11.5 14.5L18 14.5'),
    path('M6 7.75L14 7.75'),
  ],
  'trading-screens': (p) => [
    rect(2.5, 5, 9, 11, R(1.5, p, 4.5)),
    rect(12.5, 5, 9, 11, R(1.5, p, 4.5)),
    path('M4.5 12.5L6.5 9.5L8 11L9.5 8.5'),
    path('M14.5 8.5L16.5 11L18 9.5L19.5 12.5'),
    path('M7 16L7 19.5M4.5 19.5L9.5 19.5'),
    path('M17 16L17 19.5M14.5 19.5L19.5 19.5'),
  ],
  'waterfall-chart': (p) => [
    path('M2.5 21L21.35 21'),
    rect(3.5, 13, 3, 8, R(0.5, p, 1.5)),
    rect(8.5, 8, 3, 5, R(0.5, p, 1.5)),
    rect(13.5, 4, 3, 4, R(0.5, p, 1.5)),
    rect(18.5, 4, 3, 17, R(0.5, p, 1.5)),
  ],
  'bubble-chart': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    round(8.5, 14.5, 3, p),
    round(15.5, 8.5, 4, p),
    round(16.5, 17, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bull-figure': P(
    6,
    ['rattle'],
    rattle(ALL, [12, 21.5], 0.9),
    on([0, 1], [12, 6.04], pulse(1, { t: 0.3, w: 0.5, y: -0.8 })),
  ),
  'ticker-board': P(
    5,
    ['lift'],
    ...stagger([2], { x: 0, y: -1 }),
    on(3, [14.75, 14.5], pulse(1, { t: 0.3, w: 0.6, x: -1 })),
  ),
  'trading-screens': P(
    6,
    ['pop'],
    pop([0, 2, 4], [7, 19.5], 0.1),
    on([1, 3, 5], [17, 19.5], pulse(1, { t: 0.3, w: 0.6, s: 0.1 })),
  ),
  'waterfall-chart': P(5, ['lift'], ...stagger([1, 2, 3], { x: 0, y: -1.5 })),
  'bubble-chart': P(4, ['pop'], pop(1, [8.5, 14.5], 0.15), on(2, [15.5, 8.5], pulse(1, { t: 0.3, w: 0.6, s: 0.1 }))),
}
