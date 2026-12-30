// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'capsule-pill': 'medical',
  'scored-tablet': 'medical',
  'effervescent-tablet': 'medical',
  'pill-organizer': 'medical',
  'pill-cutter': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'capsule-pill': (p) => [
    poly(
      [
        [16.24, 2.1],
        [21.9, 7.76],
        [7.76, 21.9],
        [2.1, 16.24],
      ],
      [4, 4, 4, 4],
      p,
    ),
    path('M9.17 9.17L14.83 14.83'),
    path('M15.39 6.91L13.63 8.68'),
  ],
  'scored-tablet': () => [
    path('M3 10C3 6.7 7 4 12 4S21 6.7 21 10S17 16 12 16S3 13.3 3 10Z'),
    path('M3 10L3 14C3 17.3 7 20 12 20S21 17.3 21 14L21 10'),
    path('M8 12.5L16 7.5'),
  ],
  'effervescent-tablet': (p) => [
    path('M4.5 3L6.2 19.3C6.3 20.6 7.2 21.5 8.5 21.5L15.5 21.5C16.8 21.5 17.7 20.6 17.8 19.3L19.5 3'),
    path('M5.2 9C7.4 7.7 9.6 7.7 12 9S16.6 10.3 18.8 9'),
    rect(8.5, 15.5, 7, 3, R(1.5, p, 1.5)),
    round(10, 12.5, 1, p),
    round(14, 5.5, 1, p),
  ],
  'pill-organizer': (p) => [
    rect(2.5, 6, 19, 12, R(2, p, 6)),
    path('M2.5 10L21.5 10'),
    path('M8.8 6L8.8 18M15.2 6L15.2 18'),
    dot(5.5, 14),
    dot(12, 14),
    dot(18.5, 14),
  ],
  'pill-cutter': (p) => [
    path('M10.5 8C6 8.5 3 11.3 3 15S6 21.5 10.5 22Z'),
    path('M13.5 8C18 8.5 21 11.3 21 15S18 21.5 13.5 22Z'),
    poly(
      [
        [8.5, 3],
        [15.5, 3],
        [12, 11],
      ],
      [0.8, 0.8, 0.8],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'capsule-pill': P(3, ['swing'], swing(ALL, [12, 12], 12)),
  'scored-tablet': P(3, ['lift'], lift(ALL, [12, 20], 1)),
  'effervescent-tablet': P(5, ['lift'], lift([3, 4], [12, 9], 1.5)),
  'pill-organizer': P(6, ['press'], press(3, [5.5, 14], 0.8)),
  'pill-cutter': P(3, ['press'], press(2, [12, 6.4], 1)),
}
