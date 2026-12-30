// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'manifold-gauge': 'tools',
  'vacuum-gauge': 'tools',
  anemometer: 'tools',
  'thermal-camera': 'tools',
  'infrared-thermometer': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'manifold-gauge': (p) => [
    round(7, 8, 4.5, p),
    round(17, 8, 4.5, p),
    path('M7 8L5.5 6M17 8L18.5 6'),
    rect(3, 12.5, 18, 4, R(1, p, 2)),
    path('M6 16.5L6 21.5M12 16.5L12 21.5M18 16.5L18 21.5'),
  ],
  'vacuum-gauge': (p) => [
    round(12, 10.5, 8, p),
    path('M7.5 10.5a4.5 4.5 0 0 1 9 0'),
    path('M12 13L9 10'),
    rect(9.5, 18.5, 5, 3, R(0.5, p, 1.5)),
  ],
  anemometer: (p) => [
    round(12, 7.5, 5, p),
    path('M12 4.5v6M9 7.5h6'),
    rect(8.5, 12.5, 7, 9, R(1.5, p, 3.5)),
    path('M11 16h2'),
  ],
  'thermal-camera': (p) => [
    rect(3, 3.5, 18, 12, R(2.5, p, 6)),
    path('M7 15.5L8.5 21.5L12.5 21.5L12 15.5'),
    round(9.5, 9.5, 3, p),
    path('M16.5 7C17 8.5 18.5 9.5 18.5 11A2 2 0 0 1 14.5 11C14.5 9.5 16 8.5 16.5 7Z'),
  ],
  'infrared-thermometer': (p) => [
    poly(
      [
        [3, 5],
        [17, 5],
        [17, 12],
        [3, 12],
      ],
      [2, 2, 2, 2],
      p,
    ),
    pline(
      [
        [7, 12],
        [5, 20.5],
        [10, 20.5],
        [11.5, 12],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10.9 15.39C13.5 15.5 14 14.5 14 12'),
    path('M19.5 8.5L21.5 8.5M19.5 5L21.5 3.5M19.5 12L21.5 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'manifold-gauge': P(5, ['turn'], swing(2, [12, 8], 8)),
  'vacuum-gauge': P(4, ['turn'], swing(2, [12, 13], 40)),
  anemometer: P(4, ['turn'], swing(1, [12, 7.5], 45)),
  'thermal-camera': P(4, ['flicker'], flicker(3, [16.5, 10])),
  'infrared-thermometer': P(4, ['zap'], pop(3, [19, 8.5], 0.15)),
}
