// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pagination-dots': 'controls',
  'accordion-panel': 'controls',
  'split-view': 'controls',
  'segmented-button': 'controls',
  'rating-stars': 'controls',
  'chip-tag': 'controls',
  'floating-button': 'controls',
  scrollbar: 'controls',
  'combo-box': 'controls',
  'file-picker': 'controls',
}

export const recipes: Record<string, Recipe> = {
  'pagination-dots': (p) => [round(4.5, 12, 2, p), rect(9, 10.5, 6, 3.5, R(1.75, p, 1.75)), round(19.5, 12, 2, p)],
  'accordion-panel': (p) => [
    rect(3, 3, 18, 11.5, R(2, p, 5.75)),
    path('M3 8.5L21 8.5'),
    path('M6.5 11.5L14 11.5'),
    pline(
      [
        [15.5, 6.5],
        [17, 5],
        [18.5, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(3, 17, 18, 4.5, R(1.5, p, 2.25)),
  ],
  'split-view': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M12 4L12 20'),
    path('M5.5 8.5L9 8.5'),
    path('M5.5 12L9 12'),
    path('M15 8.5L18.5 8.5'),
    path('M15 12L18.5 12'),
  ],
  'segmented-button': (p) => [
    rect(2.5, 7.5, 19, 9, R(4.5, p, 4.5)),
    path('M8.5 7.5L8.5 16.5'),
    path('M15.5 7.5L15.5 16.5'),
    pline(
      [
        [10.3, 12.2],
        [11.5, 13.2],
        [13.7, 10.8],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'rating-stars': (p) => [
    poly(
      [
        [12, 2.5],
        [13.65, 6.23],
        [17.71, 6.65],
        [14.66, 9.37],
        [15.53, 13.35],
        [12, 11.3],
        [8.47, 13.35],
        [9.34, 9.37],
        [6.29, 6.65],
        [10.35, 6.23],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [6, 13.8],
        [7, 16.1],
        [9.5, 16.35],
        [7.6, 18],
        [8.15, 20.5],
        [6, 19.2],
        [3.85, 20.5],
        [4.4, 18],
        [2.5, 16.35],
        [5, 16.1],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    poly(
      [
        [18, 13.8],
        [19, 16.1],
        [21.5, 16.35],
        [19.6, 18],
        [20.15, 20.5],
        [18, 19.2],
        [15.85, 20.5],
        [16.4, 18],
        [14.5, 16.35],
        [17, 16.1],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'chip-tag': (p) => [
    rect(2.5, 7.5, 19, 9, R(4.5, p, 4.5)),
    path('M6.5 12L11.5 12'),
    path('M14.5 10.5L17.5 13.5'),
    path('M17.5 10.5L14.5 13.5'),
  ],
  'floating-button': (p) => [
    pline(
      [
        [9, 20],
        [3, 20],
        [3, 4],
        [21, 4],
        [21, 9],
      ],
      [0, 2.5, 2.5, 2.5, 0],
      p,
    ),
    round(16, 15.5, 5.5, p),
    path('M16 13L16 18'),
    path('M13.5 15.5L18.5 15.5'),
  ],
  scrollbar: (p) => [
    path('M2.5 7L11.5 7'),
    path('M2.5 12L11.5 12'),
    path('M2.5 17L8.5 17'),
    pline(
      [
        [16, 5.5],
        [18.5, 3],
        [21, 5.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(17, 8.5, 3, 7, R(1.5, p, 1.5)),
    pline(
      [
        [16, 18.5],
        [18.5, 21],
        [21, 18.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'combo-box': (p) => [
    rect(2.5, 6.5, 19, 11, R(2.5, p, 5.5)),
    path('M14 6.5L14 17.5'),
    path('M6 9.5L6 14.5'),
    pline(
      [
        [16, 11],
        [17.75, 13],
        [19.5, 11],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'file-picker': (p) => [
    pline(
      [
        [10, 19],
        [3, 19],
        [3, 4.5],
        [9, 4.5],
        [11, 7],
        [21, 7],
        [21, 9.5],
      ],
      [0, 2, 2, 2, 2, 2, 0],
      p,
    ),
    poly(
      [
        [12, 11],
        [21, 14.5],
        [17, 16],
        [15.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pagination-dots': P(3, ['page'], pop(1, [12, 12.25], 0.15)),
  'accordion-panel': P(5, ['unfold'], press(4, [12, 19.25], 1)),
  'split-view': P(6, ['split'], ...stagger([2, 3], { x: -1, y: 0 })),
  'segmented-button': P(4, ['press'], press(3, [12, 11.9], 1)),
  'rating-stars': P(3, ['rate'], ...stagger([1, 0, 2], { x: 0, y: -1 })),
  'chip-tag': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'floating-button': P(4, ['float'], lift([1, 2, 3], [16, 15.5], 1.2)),
  scrollbar: P(6, ['scroll'], lift(4, [18.5, 12], 1.5)),
  'combo-box': P(4, ['open'], lift(3, [17.75, 11.87], 1)),
  'file-picker': P(2, ['pick'], press(1, [12.37, 11.37], 1.2)),
}
