// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, press, ramp, stagger, swing, withStates } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  voltmeter: 'science',
  rheostat: 'science',
  'knife-switch': 'science',
  'dry-cell-battery': 'science',
  'prism-rainbow': 'science',
  'convex-lens': 'science',
  'concave-mirror': 'science',
  'laser-pointer': 'science',
  'optical-bench': 'science',
  interferometer: 'science',
}

export const recipes: Record<string, Recipe> = {
  voltmeter: (p) => [round(12, 12, 7, p), path('M2.5 12L5 12'), path('M19 12L21.5 12'), path('M9 8.5L12 15.5L15 8.5')],
  rheostat: () => [
    path('M2.5 13L5 13L6.5 9.5L9 16.5L12 9.5L15 16.5L17.5 9.5L19 13L21.5 13'),
    path('M6 20L18 4'),
    path('M13.5 4L18 4L18 8.5'),
  ],
  'knife-switch': (p) => [
    rect(3, 16.5, 18, 4, R(1.5, p, 2)),
    round(7, 13.5, 1.5, p),
    path('M7 15L7 16.5M14.5 16.5L14.5 12.5M17.5 16.5L17.5 12.5'),
    path('M8 12.5L14.5 6.5'),
    round(15.5, 5.5, 1.5, p),
  ],
  'dry-cell-battery': (p) => [
    rect(6, 6.5, 12, 14.5, R(2, p, 6)),
    path('M8.5 6.5L8.5 3.5L11.5 3.5L11.5 6.5'),
    path('M13.5 6.5L13.5 4.5L16 4.5L16 6.5'),
    path('M6 10.5L18 10.5'),
    path('M12 13L10 16L14 16L12 19'),
  ],
  'prism-rainbow': (p) => [
    poly(
      [
        [11, 4],
        [18, 18],
        [4, 18],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 14L7.4 11.2'),
    path('M14.5 11L21.5 8'),
    path('M15.5 13L21.5 12.5'),
    path('M16.5 15L21.5 17'),
  ],
  'convex-lens': () => [
    path('M12 3C15.5 5.5 16.5 8.5 16.5 12S15.5 18.5 12 21C8.5 18.5 7.5 15.5 7.5 12S8.5 5.5 12 3Z'),
    path('M2.5 8L12 8L21.5 14'),
    path('M2.5 16L12 16L21.5 10'),
    path('M2.5 12L21.5 12'),
  ],
  'concave-mirror': () => [
    path('M14 3C18.5 7.5 18.5 16.5 14 21'),
    path('M17 5L19.5 3.5'),
    path('M17.19 9.63L21 8.5'),
    path('M17.19 14.37L21 15.5'),
    path('M17 19L19.5 20.5'),
    path('M3 7L16.5 7L8 16'),
  ],
  'laser-pointer': (p) => [
    poly(
      [
        [1.8, 15.77],
        [12.2, 9.77],
        [14.45, 13.67],
        [4.05, 19.67],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M6 13.3L8.5 11.9'),
    path('M14.5 11L16.5 9.8'),
    path('M19 8.5L21 7.3'),
    path('M17.5 5.5L18.5 7.5'),
    path('M19.5 11.5L18 10.5'),
  ],
  'optical-bench': (p) => [
    path('M2.5 17L21.5 17'),
    path('M5 17L5 20'),
    path('M19 17L19 20'),
    path('M12 4C14 5.5 14 12.5 12 14C10 12.5 10 5.5 12 4Z'),
    path('M12 14L12 17'),
    rect(3, 6, 3.5, 6, R(1, p, 1.75)),
    path('M4.8 12L4.8 17'),
    path('M19 4L19 17'),
  ],
  interferometer: (p) => [
    rect(3.5, 9, 5, 5, R(1, p, 2.5)),
    path('M8.5 11.5L20.5 11.5'),
    path('M13 4L13 17.5'),
    path('M10.5 14L15.5 9'),
    path('M10.5 4L15.5 4'),
    path('M20.5 9L20.5 14'),
    path('M10.5 17.5A2.5 2.5 0 0 0 15.5 17.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  voltmeter: P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  rheostat: P(3, ['nudge'], press([1, 2], [12, 12], 1.2)),
  'knife-switch': withStates(
    P(5, ['press', 'on'], swing([3, 4], [7, 13.5], 10), on([3, 4], [7, 13.5], ramp(2, { r: 37 }))),
    ['on'],
  ),
  'dry-cell-battery': P(5, ['flicker'], flicker(4, [12, 16])),
  'prism-rainbow': P(5, ['flicker'], ...stagger([2, 3, 4], { x: 1, y: 0 })),
  'convex-lens': P(4, ['flicker'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
  'concave-mirror': P(6, ['flicker'], pop(5, [9.75, 11.5], 0.08)),
  'laser-pointer': P(6, ['flicker'], flicker([3, 4, 5], [18.5, 8.5])),
  'optical-bench': P(8, ['slide'], press([3, 4], [12, 10.5], 1.2)),
  interferometer: P(7, ['flicker'], pop(3, [13, 11.5], 0.1)),
}
