// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'candlestick-chart': 'charts',
  'line-chart': 'charts',
  'area-chart': 'charts',
  'scatter-plot': 'charts',
  'donut-chart': 'charts',
  'funnel-chart': 'charts',
  histogram: 'charts',
  'radar-chart': 'charts',
  treemap: 'charts',
  'flow-chart': 'charts',
}

export const recipes: Record<string, Recipe> = {
  'candlestick-chart': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6.5, 11.5, 3, 5, R(0.75, p, 1.5)),
    rect(12, 8.5, 3, 5, R(0.75, p, 1.5)),
    rect(17, 5.5, 3, 5.5, R(0.75, p, 1.5)),
    path('M8 9L8 11.5M8 16.5L8 18M13.25 6L13.25 8.5M13.25 13.5L13.25 16M18.5 3L18.5 5.5M18.5 11L18.5 14'),
  ],
  'line-chart': (p) => [
    pline(
      [
        [3.5, 3.5],
        [3.5, 20.5],
        [20.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M7 15L11 10L14 13L20 6'),
  ],
  'area-chart': (p) => [
    pline(
      [
        [3.5, 3.5],
        [3.5, 20.5],
        [20.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [7, 17],
        [7, 13],
        [11, 8],
        [15, 12],
        [20, 6.5],
        [20, 17],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'scatter-plot': (p) => [
    pline(
      [
        [3.5, 3.5],
        [3.5, 20.5],
        [20.5, 20.5],
      ],
      [0, 1, 0],
      p,
    ),
    round(8.5, 15, 1, p),
    round(11.5, 9.5, 1, p),
    round(15.5, 13, 1, p),
    round(18.5, 6, 1, p),
  ],
  'donut-chart': (p) => [round(12, 12, 9, p), round(12, 12, 4, p), path('M12 3L12 8'), path('M15.5 14L19.8 16.5')],
  'funnel-chart': (p) => [
    poly(
      [
        [3, 4],
        [21, 4],
        [18.5, 9],
        [5.5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [7, 11.5],
        [17, 11.5],
        [15, 15.5],
        [9, 15.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10, 18],
        [14, 18],
        [14, 21],
        [10, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  histogram: () => [
    path('M3 20L20 20'),
    path('M5 20L5 14L9 14L9 20'),
    path('M9 14L9 5L13 5L13 20'),
    path('M13 9L17 9L17 20'),
    path('M17 15L20 15L20 20'),
  ],
  'radar-chart': (p) => [
    poly(
      [
        [12, 2.5],
        [21.5, 9.4],
        [17.9, 20.6],
        [6.1, 20.6],
        [2.5, 9.4],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 2.62L12 12.5L2.61 9.44M12 12.5L21.39 9.44M12 12.5L17.83 20.5M12 12.5L6.17 20.5'),
    poly(
      [
        [12, 5.5],
        [16, 11.2],
        [16.4, 18.5],
        [9.5, 16],
        [5, 10.2],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  treemap: (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M14 3L14 21'),
    path('M14 12.5L21 12.5'),
    path('M17.5 12.5L17.5 21'),
    path('M17.5 16.75L21 16.75'),
  ],
  'flow-chart': (p) => [
    rect(3, 3, 9, 6, R(1.5, p, 3)),
    path('M7.5 9L7.5 12.41'),
    poly(
      [
        [7.5, 12],
        [12, 16.5],
        [7.5, 21],
        [3, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M11.59 16.5L15 16.5'),
    rect(15, 13.5, 6, 6, R(1.5, p, 3)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'candlestick-chart': P(5, ['lift'], lift([1, 2, 3, 4], [13.25, 18], 1)),
  'line-chart': P(2, ['lift'], lift(1, [13.5, 10.5], 1)),
  'area-chart': P(2, ['lift'], lift(1, [13.5, 17], 1)),
  'scatter-plot': P(5, ['pop'], pop([1, 2, 3, 4], [13.5, 10.5], 0.1)),
  'donut-chart': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  'funnel-chart': P(3, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  histogram: P(5, ['lift'], lift([1, 2, 3, 4], [12.5, 20], 1)),
  'radar-chart': P(3, ['pop'], pop(2, [10.76, 11.99], 0.15)),
  treemap: P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  'flow-chart': P(5, ['pop'], pop(4, [18, 16.5], 0.12)),
}
