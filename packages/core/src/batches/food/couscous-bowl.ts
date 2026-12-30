// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'couscous-bowl': 'food',
  'gyro-wrap': 'food',
  'feta-block': 'food',
  spanakopita: 'food',
  moussaka: 'food',
  labneh: 'food',
}

export const recipes: Record<string, Recipe> = {
  'couscous-bowl': (p) => [
    path('M2.5 13L21.5 13C21 17 17.5 20 14.5 20.5L9.5 20.5C6.5 20 3 17 2.5 13Z'),
    path('M4 13C6 7 9 4.5 12 4.5S18 7 20 13'),
    round(9.5, 10.5, 1, p),
    path('M12.35 7.85L16.05 11.28'),
    dot(12, 7.5),
    dot(12.5, 11),
    dot(16.5, 11.5),
  ],
  'gyro-wrap': (p) => [
    path('M6 9.5L18 9.5L14 20.5C13.4 21.8 10.6 21.8 10 20.5Z'),
    path('M7.5 9.5C4.5 7.5 7 4 9.5 5.5C9.5 2 14.5 2 15 5C18 3.5 19.5 7.5 16.5 9.5'),
    path('M6.8 11.5C10.8 11.5 14.8 13.5 15.7 15.82'),
    round(12, 7.5, 1.5, p),
  ],
  'feta-block': (p) => [
    path('M2.5 12L7 8.5L18 8.5L13.5 12Z'),
    path('M2.5 12L2.5 20.5L13.5 20.5L13.5 12M13.5 20.5L18 17L18 8.5'),
    path('M8.5 9.5C8.5 6.5 10.5 4 14 3.5C14 7 12 9 8.5 9.5Z'),
    round(18.5, 5, 2, p),
    path('M19.5 20.5L21 20.5'),
    dot(6, 16.5),
  ],
  spanakopita: (p) => [
    poly(
      [
        [12, 3],
        [22, 20],
        [2, 20],
      ],
      [2, 2, 2],
      p,
    ),
    path('M6.78 12C10 11 14 11 17.22 12'),
    path('M8 16L10 14.5'),
    path('M13 17L15.5 15'),
    path('M12 7v3'),
  ],
  moussaka: () => [
    path('M2.5 9.5L7 5.5L21.5 5.5L17 9.5Z'),
    path('M2.5 9.5L2.5 19L17 19L17 9.5M17 19L21.5 15L21.5 5.5'),
    path('M2.5 12.5C3.7 13.7 4.9 11.5 6.1 12.5S8.5 13.7 9.7 12.5S12.1 11.5 13.3 12.5S15.7 13.7 17 12.5'),
    path('M2.5 16L17 16'),
    path('M9 7.5L11 7.5'),
    path('M13.5 7.5L15.5 7.5'),
  ],
  labneh: () => [
    path('M2.5 12.5L21.5 12.5C20.5 17.5 17 20.5 12 20.5S3.5 17.5 2.5 12.5Z'),
    path('M5 12.5C5 9.5 8 7.5 12 7.5S19 9.5 19 12.5'),
    path('M8.5 11C9.5 9 14.5 9 14.5 11S11 12 11.5 11.2'),
    path('M14 7.5C15 4.5 17 3 20 3C19.5 6 17.5 7.5 14 7.5Z'),
    dot(9, 16),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'couscous-bowl': P(7, ['bounce'], lift([1, 2, 3], [12, 13], 1)),
  'gyro-wrap': P(4, ['bounce'], lift([1, 3], [12.13, 9.5], 1)),
  'feta-block': P(6, ['rattle'], rattle(ALL, [11.75, 11.75], 0.8)),
  spanakopita: P(5, ['pop'], pop(ALL, [12, 20], 0.08)),
  moussaka: P(6, ['press'], press([0, 4, 5], [12, 5.5], 1)),
  labneh: P(5, ['pop'], pop(3, [14, 7.5], 0.15)),
}
