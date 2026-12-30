// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'context-menu': 'controls',
  'kebab-menu': 'controls',
  'grid-menu': 'controls',
  'toggle-group': 'controls',
  'range-slider': 'controls',
  'rotary-dial': 'controls',
  'color-picker': 'controls',
  'date-picker': 'controls',
  'stepper-control': 'controls',
  'progress-bar': 'controls',
}

export const recipes: Record<string, Recipe> = {
  'context-menu': (p) => [
    poly(
      [
        [3, 3],
        [10.5, 6],
        [7, 7],
        [6, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(9.5, 9.5, 11.5, 11.5, R(2, p, 5.75)),
    path('M12.5 13L18 13'),
    path('M12.5 15.5L18 15.5'),
    path('M12.5 18L16 18'),
  ],
  'kebab-menu': (p) => [round(12, 5, 1.5, p), round(12, 12, 1.5, p), round(12, 19, 1.5, p)],
  'grid-menu': (p) => [
    rect(3.5, 3.5, 7, 7, R(1.5, p, 3.5)),
    rect(13.5, 3.5, 7, 7, R(1.5, p, 3.5)),
    rect(3.5, 13.5, 7, 7, R(1.5, p, 3.5)),
    rect(13.5, 13.5, 7, 7, R(1.5, p, 3.5)),
  ],
  'toggle-group': (p) => [
    rect(2.5, 3, 19, 7.5, R(3.75, p, 3.75)),
    round(18, 7, 1.5, p),
    rect(2.5, 13.5, 19, 7.5, R(3.75, p, 3.75)),
    round(6.5, 17.5, 1.5, p),
  ],
  'range-slider': (p) => [
    path('M2 12L5.5 12'),
    rect(5.5, 7, 3.5, 10, R(1.75, p, 1.75)),
    path('M9 10.75L15 10.75'),
    path('M9 13.25L15 13.25'),
    rect(15, 7, 3.5, 10, R(1.75, p, 1.75)),
    path('M18.5 12L22 12'),
  ],
  'rotary-dial': (p) => [
    round(12, 12, 10, p),
    round(12, 12, 3, p),
    path(
      'M18.5 10.9C19.1 10.9 19.6 11.4 19.6 12S19.1 13.1 18.5 13.1S17.4 12.6 17.4 12S17.9 10.9 18.5 10.9ZM16.6 6.3C17.2 6.3 17.7 6.8 17.7 7.4S17.2 8.5 16.6 8.5S15.5 8 15.5 7.4S16 6.3 16.6 6.3ZM12 4.4C12.6 4.4 13.1 4.9 13.1 5.5S12.6 6.6 12 6.6S10.9 6.1 10.9 5.5S11.4 4.4 12 4.4ZM7.4 6.3C8 6.3 8.5 6.8 8.5 7.4S8 8.5 7.4 8.5S6.3 8 6.3 7.4S6.8 6.3 7.4 6.3ZM5.5 10.9C6.1 10.9 6.6 11.4 6.6 12S6.1 13.1 5.5 13.1S4.4 12.6 4.4 12S4.9 10.9 5.5 10.9ZM7.4 15.5C8 15.5 8.5 16 8.5 16.6S8 17.7 7.4 17.7S6.3 17.2 6.3 16.6S6.8 15.5 7.4 15.5ZM12 17.4C12.6 17.4 13.1 17.9 13.1 18.5S12.6 19.6 12 19.6S10.9 19.1 10.9 18.5S11.4 17.4 12 17.4Z',
    ),
    path('M21 21L16.2 16.2C14.9 14.9 16 13.2 17.7 14'),
  ],
  'color-picker': (p) => [
    poly(
      [
        [10, 7],
        [15, 12],
        [7.5, 19.5],
        [3, 19.5],
        [3, 15],
      ],
      [1.2, 1.2, 1.2, 1.2, 1.2],
      p,
    ),
    path('M8.5 5.5L16.1 13.1'),
    path('M12.5 9.5L16.7 5.3C17.7 4.3 19.3 4.3 20.3 5.3S21.3 7.9 20.3 8.9L16.1 13.1'),
  ],
  'date-picker': (p) => [
    pline(
      [
        [21, 11],
        [21, 6],
        [19, 4.5],
        [5, 4.5],
        [3, 6],
        [3, 19],
        [5, 20.5],
        [11, 20.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M8 2.5L8 6'),
    path('M16 2.5L16 6'),
    path('M3 9.5L21 9.5'),
    poly(
      [
        [13, 13],
        [21, 16],
        [17.8, 17.3],
        [16.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'stepper-control': (p) => [
    rect(6, 3, 12, 18, R(3, p, 6)),
    path('M6 12L18 12'),
    pline(
      [
        [9.5, 8.5],
        [12, 6],
        [14.5, 8.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [9.5, 15.5],
        [12, 18],
        [14.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'progress-bar': (p) => [rect(2.5, 8, 19, 8, R(4, p, 4)), rect(5, 10.5, 9, 3, R(1.5, p, 1.5))],
}

export const poses: Record<string, PoseSpec> = {
  'context-menu': P(5, ['open'], lift([1, 2, 3, 4], [15.25, 15.25], 1)),
  'kebab-menu': P(3, ['open'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  'grid-menu': P(4, ['open'], pop(ALL, [12, 12], 0.12)),
  'toggle-group': P(4, ['switch'], lift([1, 3], [12.25, 12.25], 1)),
  'range-slider': P(6, ['slide'], lift(4, [16.75, 12], 1)),
  'rotary-dial': P(4, ['dial'], swing(2, [12, 12], 25)),
  'color-picker': P(3, ['pick'], lift(ALL, [12.03, 12.03], 1)),
  'date-picker': P(5, ['pick'], press(4, [13.47, 13.4], 1)),
  'stepper-control': P(4, ['step'], press(2, [12, 7.35], 1)),
  'progress-bar': P(2, ['fill'], pop(1, [5, 12], 0.12)),
}
