// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ambulance-stretcher': 'transport',
  'air-ambulance': 'transport',
  'rescue-toboggan': 'transport',
  'ambulance-motorcycle': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'ambulance-stretcher': (p) => [
    pline(
      [
        [2.5, 5],
        [7.5, 10],
        [21.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M9 7L19 7'),
    path('M19 7C20.5 7 21.5 8.5 21.5 10'),
    path('M8 10L16.17 16.75'),
    path('M17 10L8.83 16.75'),
    round(8, 18, 1.5, p),
    round(17, 18, 1.5, p),
  ],
  'air-ambulance': () => [
    path('M2.5 3.5L18.5 3.5'),
    path('M10.5 3.5L10.5 7'),
    path(
      'M10.5 7C6 7 3.5 10 3.5 12.5S5.5 17 8.5 17L12.5 17C15 17 16.5 15 16.5 12.5L21 11.5L21 7.5L19.5 10.5L16 10.5C15 8.5 13 7 10.5 7Z',
    ),
    path('M9 10v4M7 12h4'),
    path('M4.5 21L16.5 21'),
    path('M7.5 17L7 21'),
    path('M13.47 16.89L14 21'),
  ],
  'rescue-toboggan': () => [
    path('M2.5 7C2.5 12 5 15 9.5 15L21.5 15L21.5 10.5L9 10.5C7 10.5 6 9 5.5 7Z'),
    path('M4 19L21.5 19'),
    path('M10 15L10 19'),
    path('M18 15L18 19'),
    path('M14.5 5L14.5 9M12.5 7L16.5 7'),
  ],
  'ambulance-motorcycle': (p) => [
    round(5.5, 17, 3, p),
    round(18.5, 17, 3, p),
    pline(
      [
        [5.5, 17],
        [9, 12.5],
        [15, 12.5],
        [18.5, 17],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [18.5, 17],
        [15, 8],
        [12.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
    rect(3, 4.5, 8, 6.5, R(1, p, 3.25)),
    path('M7 6L7 9.5M5.25 7.75L8.75 7.75'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ambulance-stretcher': P(7, ['lift'], lift(ALL, [12, 19.5], 1)),
  'air-ambulance': P(7, ['lift'], lift(ALL, [11.75, 12.25], 1)),
  'rescue-toboggan': P(5, ['rattle'], rattle(ALL, [12, 19], 0.8)),
  'ambulance-motorcycle': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
}
