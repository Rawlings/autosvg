// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'body-fat-caliper': 'health',
  'bathroom-scale': 'health',
  'column-scale': 'health',
  'glucose-tablet': 'health',
  'ketone-meter': 'health',
}

export const recipes: Record<string, Recipe> = {
  'body-fat-caliper': () => [
    path('M8.5 3.5C3.5 6 8.7 7.1 12 12.5L17.5 21.5'),
    path('M15.5 3.5C20.5 6 15.3 7.1 12 12.5L6.5 21.5'),
    dot(12, 12.5),
    path('M8.46 18.2C10.5 19.5 13.5 19.5 15.54 18.2'),
  ],
  'bathroom-scale': (p) => [
    rect(3, 3, 18, 18, R(4, p, 9)),
    path('M7 10.5C7.5 5.5 16.5 5.5 17 10.5Z'),
    path('M12 10.5L14.12 7.1'),
    path('M8 17L10 17'),
    path('M14 17L16 17'),
  ],
  'column-scale': (p) => [
    poly(
      [
        [4, 18],
        [20, 18],
        [21.5, 21.5],
        [2.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(6.5, 2.5, 11, 7, R(1.5, p, 3.5)),
    path('M9.5 6L14.5 6'),
    path('M12 9.5L12 18'),
  ],
  'glucose-tablet': (p) => [
    round(9.5, 9.5, 7, p),
    path('M9.5 6C10.8 7.6 11.8 8.8 11.8 10A2.3 2.3 0 0 1 7.2 10C7.2 8.8 8.2 7.6 9.5 6Z'),
    path('M16.5 9.5C19.9 10.7 21.5 13 21.5 15.7A5.8 5.8 0 0 1 15.7 21.5C13 21.5 10.7 19.9 9.5 16.5'),
  ],
  'ketone-meter': (p) => [
    rect(5, 2.5, 14, 15.5, R(3, p, 7)),
    rect(7.5, 5.5, 9, 8.5, R(1, p, 4.25)),
    path('M12 7.5C13 8.7 13.8 9.5 13.8 10.3A1.8 1.8 0 0 1 10.2 10.3C10.2 9.5 11 8.7 12 7.5Z'),
    rect(10, 18, 4, 3.5, R(0.5, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'body-fat-caliper': P(4, ['pinch'], swing(0, [12, 12.5], -6), swing(1, [12, 12.5], 6)),
  'bathroom-scale': P(5, ['weigh'], swing(2, [12, 10.5], -40), press([0, 1], [12, 21], 0.8)),
  'column-scale': P(
    4,
    ['weigh'],
    press([1, 2, 3], [12, 18], 0.8),
    on(2, [12, 6], pulse(1, { t: 0.4, w: 0.6, h: -0.3 })),
  ),
  'glucose-tablet': P(3, ['chew'], pop([0, 1], [9.5, 9.5], 0.08), lift(2, [9.5, 9.5], 0.8)),
  'ketone-meter': P(4, ['read'], lift(3, [12, 19.75], -1.2), on(2, [12, 9.8], pulse(1, { t: 0.4, w: 0.6, s: 0.15 }))),
}
