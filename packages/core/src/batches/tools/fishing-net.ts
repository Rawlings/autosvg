// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fishing-net': 'tools',
  'trawl-net': 'tools',
  'cast-net': 'tools',
  'lobster-pot': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'fishing-net': (p) => [
    round(6, 5.5, 2, p),
    round(12, 5.5, 2, p),
    round(18, 5.5, 2, p),
    path('M4 6C4 15 7.5 21 12 21S20 15 20 6'),
    path('M8 6C8 11 11 15.5 17.59 17.05'),
    path('M16 6C16 11 13 15.5 6.41 17.05'),
  ],
  'trawl-net': () => [
    path('M2.5 12L8 4'),
    path('M2.5 12L8 20'),
    path('M8 4C13 5 16.5 9 21.5 10L21.5 14C16.5 15 13 19 8 20Z'),
    path('M8 9.5L17 12L8 14.5'),
    path('M15 7.24L15 16.76'),
  ],
  'cast-net': (p) => [
    path('M12 4C8 7 4 11 3 16.5C9 19 15 19 21 16.5C20 11 16 7 12 4Z'),
    path('M12 4L8.98 18.16'),
    path('M12 4L15.02 18.16'),
    path('M6.4 9.3C9.9 10.8 14.1 10.8 17.6 9.3'),
    pline(
      [
        [12, 4],
        [12, 2.5],
        [16, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    dot(4, 20.5),
    dot(12, 21),
    dot(20, 20.5),
  ],
  'lobster-pot': (p) => [
    path('M3 19V12c0-9 18-9 18 0v7z'),
    path('M7 6.32L7 19'),
    path('M17 6.32L17 19'),
    round(12, 13.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fishing-net': P(6, ['swing'], swing(ALL, [12, 3.5], 6)),
  'trawl-net': P(5, ['swing'], swing(ALL, [2.5, 12], 5)),
  'cast-net': P(8, ['swing'], swing(ALL, [12, 2.5], 6)),
  'lobster-pot': P(4, ['rattle'], rattle(ALL, [12, 19], 0.8)),
}
