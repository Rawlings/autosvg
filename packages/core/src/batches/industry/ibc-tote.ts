// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ibc-tote': 'industry',
  carboy: 'industry',
  'bulk-bag': 'industry',
  'lined-fiber-drum': 'industry',
  'acid-bottle': 'industry',
  'aerosol-can': 'industry',
  'gas-cylinder-cage': 'industry',
  'cylinder-trolley': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ibc-tote': (p) => [
    rect(3.5, 5, 17, 13, R(1.5, p, 6.5)),
    rect(9.5, 2.5, 5, 2.5, R(0.5, p, 1.25)),
    path('M9 5L9 18'),
    path('M15 5L15 18'),
    path('M3.5 11.5L20.5 11.5'),
    path('M2.5 21.5L2.5 18L21.5 18L21.5 21.5'),
    path('M12 18L12 21.5'),
  ],
  carboy: (p) => [
    path(
      'M10 5.5L10 7.5C7 8 5 10 5 13L5 19C5 20.5 6 21.5 7.5 21.5L16.5 21.5C18 21.5 19 20.5 19 19L19 13C19 10 17 8 14 7.5L14 5.5',
    ),
    rect(9, 2.5, 6, 3, R(1, p, 1.5)),
    path('M5 14L19 14'),
    path('M5 17.5L19 17.5'),
  ],
  'bulk-bag': (p) => [
    path('M5 8.5L19 8.5C18.5 10.5 19.5 12 19.5 15S18.5 19.5 19 21.5L5 21.5C5.5 19.5 4.5 18 4.5 15S5.5 10.5 5 8.5Z'),
    path('M5.5 8.5L5.5 5C5.5 2 9.5 2 9.5 5L9.5 8.5'),
    path('M14.5 8.5L14.5 5C14.5 2 18.5 2 18.5 5L18.5 8.5'),
    rect(9, 12.5, 6, 5, R(0.5, p, 2.5)),
  ],
  'lined-fiber-drum': () => [
    path('M5 5.5L5 18.5C5 22.5 19 22.5 19 18.5L19 5.5'),
    path('M5 5.5C5 1.5 19 1.5 19 5.5S5 9.5 5 5.5Z'),
    path('M5 10c0 4 14 4 14 0'),
    path('M5 15c0 4 14 4 14 0'),
  ],
  'acid-bottle': (p) => [
    rect(9, 2.5, 6, 3, R(0.5, p, 1.5)),
    path(
      'M10 5.5L10 7.5C7.5 8 6 9.5 6 12L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 12C18 9.5 16.5 8 14 7.5L14 5.5',
    ),
    path('M12 11.5C13.5 13.5 14.8 14.7 14.8 16.3A2.8 2.8 0 0 1 9.2 16.3C9.2 14.7 10.5 13.5 12 11.5Z'),
  ],
  'aerosol-can': (p) => [
    rect(5, 10.5, 10, 11, R(2, p, 5)),
    path('M5.59 11.09C5 7.5 7 6.5 10 6.5S15 7.5 14.41 11.09'),
    rect(8, 3, 4, 3.5, R(0.5, p, 1.75)),
    path('M5 17.5L15 17.5'),
    dot(16, 4),
    dot(18.5, 3),
    dot(18.5, 6),
  ],
  'gas-cylinder-cage': (p) => [
    rect(3, 3.5, 18, 18, R(1.5, p, 9)),
    path('M6 21.5L6 11C6 7.5 10.5 7.5 10.5 11L10.5 21.5'),
    path('M13.5 21.5L13.5 11C13.5 7.5 18 7.5 18 11L18 21.5'),
    path('M3 14.5L21 14.5'),
    path('M8.25 8.38L8.25 6.5'),
    path('M15.75 8.38L15.75 6.5'),
  ],
  'cylinder-trolley': (p) => [
    rect(10.5, 6.5, 7.5, 11.5, R(3, p, 3.75)),
    path('M14.25 6.5L14.25 3.5'),
    path('M12.25 3.5L16.25 3.5'),
    pline(
      [
        [3, 2.5],
        [6.5, 4],
        [6.5, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 21L20 21'),
    round(6.5, 18.5, 2.5, p),
    path('M6.5 11.5L18 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ibc-tote': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  carboy: P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'bulk-bag': P(4, ['swing'], swing(ALL, [12, 2.75], 6)),
  'lined-fiber-drum': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'acid-bottle': P(3, ['press'], press(ALL, [12, 21.5], 1)),
  'aerosol-can': P(7, ['press'], press(2, [10, 6.5], 1)),
  'gas-cylinder-cage': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'cylinder-trolley': P(7, ['swing'], swing(ALL, [3, 21], -6)),
}
