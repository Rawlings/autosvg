// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, stagger } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'box-plot': 'charts',
  'heatmap-grid': 'charts',
  'sankey-diagram': 'charts',
  'venn-diagram': 'charts',
  'mind-map': 'charts',
  'decision-tree': 'charts',
  'pyramid-chart': 'charts',
  'gauge-chart': 'charts',
  'stacked-bar-chart': 'charts',
  'combo-chart': 'charts',
}

export const recipes: Record<string, Recipe> = {
  'box-plot': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6.5, 9, 4.5, 6, R(0.5, p, 2.25)),
    path('M6.5 12L11 12'),
    path('M8.75 4.5L8.75 9M8.75 15L8.75 18'),
    rect(14.5, 7, 4.5, 7, R(0.5, p, 2.25)),
    path('M14.5 11L19 11'),
    path('M16.75 3.5L16.75 7M16.75 14L16.75 17.5'),
  ],
  'heatmap-grid': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M9 3v18M15 3v18'),
    path('M3 9h18M3 15h18'),
    path('M4.5 7.5L7.5 4.5M10.5 13.5L13.5 10.5M16.5 19.5L19.5 16.5'),
  ],
  'sankey-diagram': () => [
    path('M3 3L3 10'),
    path('M3 14L3 21'),
    path('M21 3L21 7'),
    path('M21 11L21 21'),
    path('M3 4.5C11 4.5 13 5 21 5M3 8.5C11 8.5 13 13 21 13M3 15.5C11 15.5 13 7 21 7M3 19.5C11 19.5 13 19 21 19'),
  ],
  'venn-diagram': (p) => [round(9, 12, 6.5, p), round(15, 12, 6.5, p)],
  'mind-map': (p) => [
    rect(8.5, 9.5, 7, 5, R(2.5, p, 2.5)),
    round(5, 5, 2.5, p),
    round(19, 5, 2.5, p),
    round(5, 19, 2.5, p),
    round(19, 19, 2.5, p),
    path('M6.8 6.8L9.59 9.93M17.2 6.8L14.41 9.93M6.8 17.2L9.59 14.07M17.2 17.2L14.41 14.07'),
  ],
  'decision-tree': (p) => [
    poly(
      [
        [12, 2.5],
        [16, 6.5],
        [12, 10.5],
        [8, 6.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [8.41, 6.5],
        [5.5, 6.5],
        [5.5, 15.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    pline(
      [
        [15.59, 6.5],
        [18.5, 6.5],
        [18.5, 15.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    rect(3, 15.5, 5, 5.5, R(1, p, 2.5)),
    round(18.5, 18, 2.5, p),
  ],
  'pyramid-chart': (p) => [
    poly(
      [
        [12, 2],
        [21.5, 20.5],
        [2.5, 20.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M8.8 8.25L15.2 8.25'),
    path('M5.7 14.25L18.3 14.25'),
  ],
  'gauge-chart': () => [
    path('M2.5 17C2.5 11.75 6.75 7.5 12 7.5S21.5 11.75 21.5 17L16.5 17C16.5 14.5 14.5 12.5 12 12.5S7.5 14.5 7.5 17Z'),
    path('M12 7.5L12 12.5'),
    path('M5.3 10.3L8.8 13.8'),
    path('M18.7 10.3L15.2 13.8'),
  ],
  'stacked-bar-chart': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6.5, 9, 5, 12, R(1, p, 2.5)),
    path('M6.5 15L11.5 15'),
    rect(14.5, 4, 5, 17, R(1, p, 2.5)),
    path('M14.5 10L19.5 10'),
    path('M14.5 15L19.5 15'),
  ],
  'combo-chart': (p) => [
    pline(
      [
        [3, 3],
        [3, 21],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
    rect(6, 15, 3, 6, R(0.5, p, 1.5)),
    rect(11.5, 12, 3, 9, R(0.5, p, 1.5)),
    rect(17, 14, 3, 7, R(0.5, p, 1.5)),
    path('M7.5 10L13 4L18.5 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'box-plot': P(
    7,
    ['lift'],
    lift([1, 2, 3], [8.75, 11.25], 1),
    on([4, 5, 6], [16.75, 10.5], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
  'heatmap-grid': P(4, ['pop'], pop(3, [12, 12], 0.08), on([0, 1, 2], [12, 12], pulse(1, { t: 0.3, w: 0.6, s: 0.04 }))),
  'sankey-diagram': P(
    5,
    ['pop'],
    pop(4, [12, 12], 0.05),
    on([0, 1, 2, 3], [12, 12], pulse(1, { t: 0.3, w: 0.6, s: 0.05 })),
  ),
  'venn-diagram': P(
    2,
    ['pop'],
    on(0, [9, 12], pulse(1, { t: 0, w: 0.7, x: -0.6 })),
    on(1, [15, 12], pulse(1, { t: 0.2, w: 0.7, x: 0.6 })),
  ),
  'mind-map': P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'decision-tree': P(5, ['pop'], pop([3, 4], [12, 18.25], 0.1)),
  'pyramid-chart': P(3, ['lift'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'gauge-chart': P(
    4,
    ['pop'],
    pop(ALL, [12, 17], 0.08),
    on([1, 2, 3], [12, 10.65], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'stacked-bar-chart': P(
    6,
    ['lift'],
    lift([1, 2], [9, 21], 1),
    on([3, 4, 5], [17, 21], pulse(1, { t: 0.3, w: 0.6, y: -1 })),
  ),
  'combo-chart': P(5, ['lift'], lift(4, [13, 7], 1.5), on([1, 2, 3], [13, 21], pulse(1, { t: 0.3, w: 0.6, y: -0.8 }))),
}
