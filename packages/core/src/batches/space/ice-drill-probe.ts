// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ice-drill-probe': 'space',
  'impactor-probe': 'space',
  'gateway-station': 'space',
  'lunar-crawler': 'space',
  'asteroid-miner': 'space',
  'satellite-constellation': 'space',
  'orbit-transfer': 'space',
}

export const recipes: Record<string, Recipe> = {
  'ice-drill-probe': () => [
    path('M2.5 11.5L9 11.5'),
    path('M15 11.5L21.5 11.5'),
    path('M9 3L15 3L15 16L12 21.5L9 16Z'),
    path('M9 6.5L15 9.5'),
    path('M9 11.5L15 14.5'),
  ],
  'impactor-probe': (p) => [
    path('M9.5 4.5C9.5 3.5 10.5 2.5 12 2.5S14.5 3.5 14.5 4.5L14.5 10L12 14.5L9.5 10Z'),
    path('M9.5 5.5L6.5 3'),
    path('M14.5 5.5L17.5 3'),
    pline(
      [
        [2.5, 18],
        [8, 18],
        [10, 21],
        [14, 21],
        [16, 18],
        [21.5, 18],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M7 15L4.5 12'),
    path('M17 15L19.5 12'),
  ],
  'gateway-station': (p) => [
    rect(11.5, 6.5, 9, 5, R(2.5, p, 2.5)),
    path('M16 3L16 6.5'),
    path('M16 11.5L16 15'),
    path('M13 3L19 3'),
    path('M13 15L19 15'),
    round(7, 17, 4.5, p),
  ],
  'lunar-crawler': (p) => [
    rect(5, 7, 12, 6.5, R(1.5, p, 3.25)),
    rect(3, 16, 18, 5, R(2.5, p, 2.5)),
    path('M8 13.5L8 16'),
    path('M14 13.5L14 16'),
    path('M17 10L20.5 6'),
    round(20, 4.5, 1.5, p),
  ],
  'asteroid-miner': (p) => [
    path('M5 14.5L9 12L14 13L17.5 16.5L15.5 21L9.5 21.5L4.5 18.5Z'),
    rect(9, 3, 7, 4.5, R(1.5, p, 2.25)),
    path('M10.5 7.5L8.19 12.51'),
    path('M14.5 7.5L15.75 14.75'),
    path('M4 5.25L9 5.25'),
    path('M16 5.25L21 5.25'),
  ],
  'satellite-constellation': (p) => [
    rect(10.5, 4, 3, 4, R(0.5, p, 1.5)),
    rect(5, 16.5, 3, 4, R(0.5, p, 1.5)),
    rect(16, 16.5, 3, 4, R(0.5, p, 1.5)),
    path('M7.5 6L10.5 6M13.5 6L16.5 6M2.5 18.5L5 18.5M8 18.5L10.5 18.5M13.5 18.5L16 18.5M19 18.5L21.5 18.5'),
    path('M9.5 9.5L7.5 13M14.5 9.5L16.5 13'),
  ],
  'orbit-transfer': (p) => [
    round(6, 18, 3, p),
    path('M6 10.5A7.5 7.5 0 0 1 13.5 18'),
    path('M6 3.5A14.5 14.5 0 0 1 20.5 18'),
    path('M11.3 12.7L19.5 4.5'),
    path('M15 4.5L19.5 4.5L19.5 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ice-drill-probe': P(5, ['press'], press([2, 3, 4], [12, 12.25], 1)),
  'impactor-probe': P(6, ['press'], press([0, 1, 2], [12, 8.5], 1)),
  'gateway-station': P(6, ['lift'], lift([0, 1, 2, 3, 4], [16, 9], 1)),
  'lunar-crawler': P(6, ['rattle'], rattle(ALL, [12.25, 21], 0.8)),
  'asteroid-miner': P(6, ['press'], press([1, 2, 3, 4, 5], [12.5, 8.88], 1)),
  'satellite-constellation': P(5, ['pop'], pop(ALL, [12, 12.25], 0.08)),
  'orbit-transfer': P(5, ['lift'], lift([3, 4], [15.4, 8.6], 1)),
}
