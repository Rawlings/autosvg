// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'school-bell': 'learning',
  'globe-stand': 'learning',
  'periodic-table': 'learning',
  prism: 'learning',
  beaker: 'learning',
  funnel: 'learning',
  'bunsen-burner': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'school-bell': (p) => [
    path('M8 10.5C8 9.5 9.5 9 12 9S16 9.5 16 10.5C16 15 17.5 17 20.5 18.5L3.5 18.5C6.5 17 8 15 8 10.5Z'),
    rect(10, 2.5, 4, 6.5, R(2, p, 2)),
    path('M9.5 18.5C9.5 22.5 14.5 22.5 14.5 18.5'),
  ],
  'globe-stand': (p) => [
    round(11, 10, 6, p),
    path('M15.5 3.5C20.5 7.5 19.5 14.5 13.5 17.5C11 18.7 8 18.5 5.5 17'),
    path('M11 18.22L11 21'),
    path('M7 21L15 21'),
    path('M5 10L17 10'),
  ],
  'periodic-table': (p) => [
    path('M2.5 2.5L6 2.5L6 7.5L14 7.5L14 5L18 5L18 2.5L21.5 2.5L21.5 15L2.5 15Z'),
    path('M2.5 11L21.5 11'),
    path('M6 7.5L6 15M10 7.5L10 15M14 7.5L14 15M18 5L18 15'),
    rect(6, 18, 15.5, 3.5, R(0.75, p, 1.75)),
    path('M10 18L10 21.5M14 18L14 21.5M18 18L18 21.5'),
  ],
  prism: (p) => [
    poly(
      [
        [12, 4],
        [20, 18],
        [4, 18],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M2.5 12L8 11'),
    path('M16 11L21.5 9'),
    path('M17.11 12.94L21.5 13.5'),
  ],
  beaker: () => [
    path('M5 3.5C6.5 3.5 7 4.3 7 5.5L7 18C7 19.5 8 20.5 9.5 20.5L15.5 20.5C17 20.5 18 19.5 18 18L18 3.5'),
    path('M7 11L18 11'),
    path('M15 14.5L18 14.5'),
    path('M15 17.5L18 17.5'),
  ],
  funnel: (p) => [
    path('M3 5C3 3.6 7 2.5 12 2.5S21 3.6 21 5S17 7.5 12 7.5S3 6.4 3 5Z'),
    pline(
      [
        [3, 5],
        [10, 12],
        [10, 15.5],
        [14, 15.5],
        [14, 12],
        [21, 5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path(
      'M12 17.2C13.2 18.5 13.8 19.2 13.8 19.7C13.8 20.7 13 21.4 12 21.4S10.2 20.7 10.2 19.7C10.2 19.2 10.8 18.5 12 17.2Z',
    ),
  ],
  'bunsen-burner': (p) => [
    poly(
      [
        [12, 19],
        [12, 11.5],
        [16, 11.5],
        [16, 19],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M10.5 14.5L17.5 14.5'),
    poly(
      [
        [10, 19],
        [18, 19],
        [20, 21.5],
        [8, 21.5],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M12 16.5C7.5 16.5 9 20.5 4.5 20.5'),
    path(
      'M13.5 2.5C14.2 4 17 4.8 17 6.8C17 8.2 15.7 9 14 9S11 8.2 11 6.8C11 6 11.4 5.3 12 4.8C12.2 5.5 12.7 5.8 13.3 5.9C14 5 13.9 3.7 13.5 2.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'school-bell': P(3, ['swing'], swing(ALL, [12, 2.5], 12)),
  'globe-stand': P(5, ['swing'], swing([0, 4], [11, 10], 10)),
  'periodic-table': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  prism: P(4, ['stagger'], ...stagger([2, 3], { x: 1, y: 0 })),
  beaker: P(4, ['rattle'], rattle(ALL, [11.5, 20.5], 0.8)),
  funnel: P(3, ['rattle'], rattle(ALL, [12, 21.4], 0.8)),
  'bunsen-burner': P(5, ['flicker'], flicker(4, [14, 9])),
}
