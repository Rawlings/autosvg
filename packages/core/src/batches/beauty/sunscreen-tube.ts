// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sunscreen-tube': 'beauty',
  'ointment-tube': 'beauty',
  'moisturizer-pump': 'beauty',
  'lip-balm': 'beauty',
  'pimple-patch': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'sunscreen-tube': (p) => [
    path('M4.5 2.5L19.5 2.5L17 17L7 17Z'),
    rect(8, 17, 8, 4.5, R(1, p, 2.25)),
    round(12, 9.5, 2, p),
    path('M12 4.5L12 6M12 13L12 14.5M7 9.5L8.5 9.5M15.5 9.5L17 9.5'),
  ],
  'ointment-tube': (p) => [
    path('M2.5 7.5L2.5 16.5'),
    path('M2.5 7.5L15.5 9L15.5 15L2.5 16.5'),
    rect(15.5, 10.5, 2, 3, R(0.5, p, 1)),
    rect(17.5, 9, 4, 6, R(1, p, 2)),
    path('M7.5 12L11.5 12M9.5 10L9.5 14'),
  ],
  'moisturizer-pump': (p) => [
    rect(5.5, 10, 13, 11.5, R(3, p, 5.75)),
    rect(9.5, 6.5, 5, 3.5, R(1, p, 1.75)),
    pline(
      [
        [12, 6.5],
        [12, 3.5],
        [6.5, 3.5],
        [6.5, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 16C9 14.5 12 12 12 12S15 14.5 15 16A3 3 0 0 1 9 16Z'),
  ],
  'lip-balm': (p) => [
    rect(8, 11, 8, 10.5, R(2, p, 4)),
    rect(9, 8, 6, 3, R(0.5, p, 1.5)),
    path('M9.5 8L9.5 5C9.5 3.5 11 2.5 12.5 2.5S14.5 3.5 14.5 5L14.5 8'),
    path('M8 15L16 15'),
  ],
  'pimple-patch': (p) => [
    path('M21.5 12C21.5 6.8 17.2 2.5 12 2.5S2.5 6.8 2.5 12S6.8 21.5 12 21.5C12 15.5 15.5 12 21.5 12Z'),
    path('M12 21.5C17 20.5 20.5 17 21.5 12'),
    round(10, 10, 3, p),
    dot(10, 10),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sunscreen-tube': P(4, ['press'], press([0, 2, 3], [12, 2.5], 0.8)),
  'ointment-tube': P(5, ['press'], press([0, 1, 4], [15.5, 12], 1)),
  'moisturizer-pump': P(4, ['press'], press(2, [9.25, 3.5], 1)),
  'lip-balm': P(4, ['lift'], lift([1, 2], [12, 11], 1.2)),
  'pimple-patch': P(4, ['pop'], pop([2, 3], [10, 10], 0.15)),
}
