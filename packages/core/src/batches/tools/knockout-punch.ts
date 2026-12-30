// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'knockout-punch': 'tools',
  'sheet-metal-snips': 'tools',
  'gauge-block': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'knockout-punch': (p) => [
    rect(9, 2.5, 6, 3.5, R(1, p, 1.75)),
    path('M7 6h10v5H7z'),
    path('M2.5 13.5L21.5 13.5'),
    poly(
      [
        [7, 21.5],
        [7, 15.5],
        [12, 18.5],
        [17, 15.5],
        [17, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 11L12 18.5'),
  ],
  'sheet-metal-snips': (p) => [
    path('M8.5 2.5L14.5 13'),
    path('M15.5 2.5L9.5 13'),
    round(12, 9, 0.5, p),
    path('M9.5 13C6.5 15.5 5 18 5 20A1.7 1.7 0 0 0 8.3 20.5C8.8 18 10.3 16 12 14Z'),
    path('M14.5 13C17.5 15.5 19 18 19 20A1.7 1.7 0 0 1 15.7 20.5C15.2 18 13.7 16 12 14Z'),
  ],
  'gauge-block': (p) => [
    rect(3.5, 3.5, 11.5, 17, R(1, p, 5.75)),
    path('M3.5 9L15 9'),
    path('M3.5 13L15 13'),
    path('M19.5 3.5L19.5 20.5'),
    path('M17.5 3.5L21.5 3.5'),
    path('M17.5 20.5L21.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'knockout-punch': P(5, ['punch'], press([0, 1, 4], [12, 2.5], 1)),
  'sheet-metal-snips': P(5, ['snip'], swing([0, 4], [12, 9], -8), swing([1, 3], [12, 9], 8)),
  'gauge-block': P(6, ['slide'], rattle([1, 2], [9.25, 11], 1)),
}
