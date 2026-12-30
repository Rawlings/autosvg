// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'play-mat': 'baby',
  teether: 'baby',
  'swaddle-wrap': 'baby',
  'corner-guard': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'play-mat': (p) => [
    path('M4 19.5C4 0 20 0 20 19.5'),
    path('M9 5.8L9 10'),
    round(9, 12, 2, p),
    path('M15 5.8L15 10'),
    round(15, 12, 2, p),
    path('M2.5 19.5L21.5 19.5'),
  ],
  teether: (p) => [
    round(12, 14, 6.5, p),
    round(12, 14, 3, p),
    round(12, 5.5, 2, p),
    round(4.5, 18.5, 2, p),
    round(19.5, 18.5, 2, p),
  ],
  'swaddle-wrap': (p) => [
    path('M12 2.5C7.5 2.5 5.5 6 6 10.5C6.5 16 9 21.5 12 21.5S17.5 16 18 10.5C18.5 6 16.5 2.5 12 2.5Z'),
    round(12, 8, 3, p),
    path('M6.2 12C9.2 13 14.7 15.5 16.26 17.39'),
  ],
  'corner-guard': (p) => [
    poly(
      [
        [12, 3.5],
        [21, 3.5],
        [21, 14],
        [17, 14],
        [17, 7.5],
        [12, 7.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 7.5L12.44 7.5'),
    path('M17 13.56L17 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'play-mat': P(6, ['swing'], swing([1, 2], [9, 5.8], 12), swing([3, 4], [15, 5.8], -12)),
  teether: P(5, ['rattle'], rattle(ALL, [12, 12], 0.9)),
  'swaddle-wrap': P(3, ['swing'], swing(ALL, [12, 12], 7)),
  'corner-guard': P(3, ['pop'], pop(0, [16.5, 8.75], 0.12)),
}
