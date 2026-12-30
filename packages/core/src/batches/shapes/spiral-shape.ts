// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spiral-shape': 'shapes',
  'wave-line': 'shapes',
  'zigzag-line': 'shapes',
  'dashed-circle': 'shapes',
  'bezier-curve': 'shapes',
  'polygon-tool': 'shapes',
}

export const recipes: Record<string, Recipe> = {
  'spiral-shape': () => [
    path(
      'M13 11C13 9.9 15.5 9.9 15.5 11.5C15.5 13.7 13.5 14.5 12 14.5C9.5 14.5 8 12.5 8 10.3C8 7.3 10.5 5.5 13.5 5.5C17.2 5.5 19.5 8.3 19.5 11.5C19.5 16 16 19 12 19C7.2 19 4.5 15.2 4.5 11',
    ),
  ],
  'wave-line': () => [path('M2.5 12C4 8.5 5.5 7 7.25 7C10.75 7 13.25 17 16.75 17C18.5 17 20 15.5 21.5 12')],
  'zigzag-line': (p) => [
    pline(
      [
        [2.5, 16.5],
        [7.25, 6.5],
        [12, 16.5],
        [16.75, 6.5],
        [21.5, 16.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
  ],
  'dashed-circle': () => [
    path('M9.7 3.3C11.2 2.9 12.8 2.9 14.3 3.3'),
    path('M18.4 5.6C19.5 6.7 20.3 8.1 20.7 9.6'),
    path('M20.7 14.4C20.3 15.9 19.5 17.3 18.4 18.4'),
    path('M14.3 20.7C12.8 21.1 11.2 21.1 9.7 20.7'),
    path('M5.6 18.4C4.5 17.3 3.7 15.9 3.3 14.4'),
    path('M3.3 9.6C3.7 8.1 4.5 6.7 5.6 5.6'),
  ],
  'bezier-curve': (p) => [
    rect(2.5, 15.5, 4, 4, R(1, p, 2)),
    rect(17.5, 15.5, 4, 4, R(1, p, 2)),
    path('M4.5 15.5C4.5 10 7 6.8 10.25 6.5M13.75 6.5C17 6.8 19.5 10 19.5 15.5'),
    path('M4.5 6.5L10.25 6.5M13.75 6.5L19.5 6.5'),
    round(12, 6.5, 2, p),
  ],
  'polygon-tool': (p) => [
    path('M13.6 5.7L17.4 8.8M18.4 11.9L16.6 17.1M14 19H10M7.4 17.1L5.6 11.9M6.6 8.8L10.4 5.7'),
    round(12, 4.5, 2, p),
    round(19, 10, 2, p),
    round(16, 19, 2, p),
    round(8, 19, 2, p),
    round(5, 10, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spiral-shape': P(1, ['swing'], swing(ALL, [12, 12.25], 20)),
  'wave-line': P(1, ['rattle'], rattle(ALL, [12, 12], 1)),
  'zigzag-line': P(1, ['rattle'], rattle(ALL, [12, 12.17], 1)),
  'dashed-circle': P(6, ['swing'], swing(ALL, [12, 12], 30)),
  'bezier-curve': P(5, ['swing'], swing([3, 4], [12, 6.5], 10)),
  'polygon-tool': P(6, ['pop'], pop(ALL, [12, 11.75], 0.08)),
}
