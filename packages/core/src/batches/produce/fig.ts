// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  fig: 'produce',
  'date-fruit': 'produce',
  quince: 'produce',
  'pimento-olive': 'produce',
}

export const recipes: Record<string, Recipe> = {
  fig: () => [
    path(
      'M12 6C14 6 13.5 8 15.5 9.5S19.5 13 19.5 15C19.5 19 16 21 12 21S4.5 19 4.5 15C4.5 13 6.5 11 8.5 9.5S10 6 12 6Z',
    ),
    path('M12 6C12 4.5 12.5 3.2 14 2.5'),
    path('M9 20.5C7.5 17.5 8 13.5 11 10'),
    path('M15 20.5C16.5 17.5 16 13.5 13 10'),
  ],
  'date-fruit': () => [
    path('M8 8C10.5 5.5 15 8 15 14S12.5 21.5 10 20.5S5 15 5.5 12S6 10 8 8Z'),
    path('M10.97 7.12C11 5 12 3.5 14 2.5'),
    path('M14 7C17 5 20 6 19.5 10.5C19 14 17.5 16.5 14.76 16.9'),
    path('M9 11c-.8 2-.8 4 0 6'),
  ],
  quince: () => [
    path(
      'M10 7.5C11 6 14 6 15 7.5S15.2 10 17.2 11.3S20.2 14.5 19.5 17S17 21.2 15 21C13.5 20.8 12.5 21.7 11 21.5C8.5 21.2 5.5 19.5 5 17S6 12.8 7.5 11.5S9 9 10 7.5Z',
    ),
    path('M12.5 6.38C12.5 5 12.5 3.5 13.5 2.5'),
    path('M12.8 4.5C11 2.5 8 2.5 6 4C7.5 6.5 11 6.5 12.8 4.5Z'),
    path('M9.5 12C8 13.5 7.5 15.5 8 17'),
  ],
  'pimento-olive': (p) => [
    path('M14 4C17.5 2.5 21 6 20 10C18.5 16 12 21 7.5 20.5S2.5 16 4 12.5S9.5 6 14 4Z'),
    round(15, 9, 3, p),
    round(15, 9, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  fig: P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'date-fruit': P(4, ['swing'], swing(ALL, [12.5, 2.5], 8)),
  quince: P(4, ['swing'], swing(ALL, [12.31, 2.5], 8)),
  'pimento-olive': P(3, ['pop'], pop([1, 2], [15, 9], 0.15)),
}
