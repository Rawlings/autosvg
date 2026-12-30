// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hot-air-station': 'computing',
  'helping-hands-tool': 'computing',
  'anti-static-wristband': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'hot-air-station': (p) => [
    rect(2.5, 11, 11.5, 10, R(2, p, 5)),
    rect(5, 13.5, 6.5, 3, R(0.75, p, 1.5)),
    path('M5.5 18.5L7 18.5'),
    path('M8.5 11C8.5 1.5 18.5 1 18.5 4'),
    path('M16.5 6A2 2 0 0 1 20.5 6L20.5 11.5L19.75 12.5L19.75 15.5L17.25 15.5L17.25 12.5L16.5 11.5Z'),
    path('M17 18L17 20.5M20 18L20 20.5'),
  ],
  'helping-hands-tool': (p) => [
    rect(5, 16.5, 14, 3.5, R(1.5, p, 1.75)),
    pline(
      [
        [8, 16.5],
        [3, 12.5],
        [3, 7],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [16, 16.5],
        [21, 12.5],
        [21, 7],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9.72 4.22L3 7L9.72 9.78M7 5.2L8.5 6.8L9.5 6M7 8.8L8.5 6.8'),
    path('M14.28 4.22L21 7L14.28 9.78M17 5.2L15.5 6.8L14.5 6M17 8.8L15.5 6.8'),
    rect(9.5, 4, 5, 6, R(0.75, p, 2.5)),
  ],
  'anti-static-wristband': (p) => [
    path('M2.5 8C2.5 5 5.9 3 10 3S17.5 5 17.5 8S14.1 13 10 13S2.5 11 2.5 8Z'),
    path('M5.5 8C5.5 6.6 7.5 5.8 10 5.8S14.5 6.6 14.5 8S12.5 10.2 10 10.2S5.5 9.4 5.5 8Z'),
    round(10, 13, 2, p),
    path('M10 15C10 18 11.5 20 13 19.5S14 16 12.5 16.5S13 21.5 17.5 18.9'),
    pline(
      [
        [21.5, 15],
        [17, 19],
        [21.5, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hot-air-station': P(6, ['blow'], ...stagger([5], { x: 0, y: 1 }), press([4, 3], [14.5, 8.93], 0.8)),
  'helping-hands-tool': P(6, ['grip'], swing([1, 3], [8, 16.5], 4), swing([2, 4], [16, 16.5], -4)),
  'anti-static-wristband': P(5, ['ground'], swing([3, 4], [10, 15], 6)),
}
