// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  raspberry: 'produce',
  blackberry: 'produce',
  gooseberry: 'produce',
  redcurrant: 'produce',
  elderberry: 'produce',
  grapefruit: 'produce',
  tangerine: 'produce',
}

export const recipes: Record<string, Recipe> = {
  raspberry: () => [
    path(
      'M12 7C13.5 5.5 16 6 16.5 8C18.5 8 19.5 10 18.5 11.5C20 13 19.5 15 17.7 15.5C18.2 17.5 16.7 19.3 14.7 18.7C14.5 20.5 13.5 21.7 12 21.7S9.5 20.5 9.3 18.7C7.3 19.3 5.8 17.5 6.3 15.5C4.5 15 4 13 5.5 11.5C4.5 10 5.5 8 7.5 8C8 6 10.5 5.5 12 7Z',
    ),
    path('M8.5 11.5C9 13.5 11.5 14 12 12C12.5 14 15 13.5 15.5 11.5'),
    path('M9.5 15.5C10 17.5 14 17.5 14.5 15.5'),
    path('M12 6.5L12 2.5M12 6.5L7.5 3.5M12 6.5L16.5 3.5'),
  ],
  blackberry: (p) => [
    round(9.5, 7.5, 3, p),
    round(14.5, 7.5, 3, p),
    round(8, 12, 3, p),
    round(12, 11.5, 3, p),
    round(16, 12, 3, p),
    round(12, 16.5, 3, p),
  ],
  gooseberry: () => [
    path('M12 5.5C17 5.5 20 9 20 13.5S17 21.5 12 21.5S4 18 4 13.5S7 5.5 12 5.5Z'),
    path('M12 5.5L12 21.5'),
    path('M12 5.5C7 9.5 7 17.5 12 21.5'),
    path('M12 5.5C17 9.5 17 17.5 12 21.5'),
    path('M12 5.5C12 3.5 13 2.5 14.5 2'),
  ],
  redcurrant: (p) => [
    path('M10 2c3 3 3 9 1 15'),
    round(7.5, 8.5, 2.5, p),
    round(16, 9, 2.5, p),
    round(8, 14.5, 2.5, p),
    round(15.5, 15, 2.5, p),
    round(11, 19.5, 2.5, p),
  ],
  elderberry: (p) => [
    path('M12 22L12 14L5.13 8.4M12 14L12 6M12 14L18.87 8.4M12 17L8 12.5M12 17L16 12.5'),
    round(4.5, 6.5, 2, p),
    round(12, 4, 2, p),
    round(19.5, 6.5, 2, p),
    round(8, 10.5, 2, p),
    round(16, 10.5, 2, p),
  ],
  grapefruit: () => [
    path('M2.5 9C2.5 6 6.5 4 12 4S21.5 6 21.5 9S17.5 14 12 14S2.5 12 2.5 9Z'),
    path('M2.5 9C2.5 15.5 6.5 20.5 12 20.5S21.5 15.5 21.5 9'),
    path('M12 9L6 6.5M12 9L18 6.5M12 9L12 4M12 9L6 11.5M12 9L18 11.5M12 9L12 14'),
  ],
  tangerine: () => [
    path('M12 4C16.5 4 19.5 6.5 19.5 10.5S16.5 16 12 16S4.5 14.5 4.5 10.5S7.5 4 12 4Z'),
    path('M12 4C9 6.5 9 13.5 12 16M12 4C15 6.5 15 13.5 12 16'),
    path('M4.5 11C2 12 1.5 15 2 17C5 17 7 16.5 8.34 15.55'),
    path('M19.5 11C22 12 22.5 15 22 17C19 17 17 16.5 15.66 15.55'),
    path('M12 16C10 17 9.5 18.5 10 20C12 19.5 13.5 19.5 14 20C14.5 18.5 14 17 12 16Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  raspberry: P(4, ['bob'], swing(ALL, [12, 2.5], 8)),
  blackberry: P(6, ['bob'], swing(ALL, [12, 4.5], 8)),
  gooseberry: P(5, ['bob'], swing(ALL, [12, 2], 8)),
  redcurrant: P(6, ['sway'], swing(ALL, [11.75, 2], 8)),
  elderberry: P(6, ['sway'], swing(ALL, [12, 22], 6)),
  grapefruit: P(3, ['rock'], swing(ALL, [12, 20.5], 8)),
  tangerine: P(5, ['peel'], pop([0, 1], [12, 10], 0.1)),
}
