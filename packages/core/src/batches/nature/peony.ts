// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  peony: 'nature',
  hydrangea: 'nature',
}

export const recipes: Record<string, Recipe> = {
  peony: () => [
    path(
      'M7 5.5C8 2.5 11.5 2.5 12 4.5C13 2.5 16.5 2.5 17 5.5C20 5 22 8 20 10C22 13 19 17 15.5 16C14.5 18 9.5 18 8.5 16C5 17 2 13 4 10C2 8 4 5 7 5.5Z',
    ),
    path('M7.5 8.5C7.5 14.5 16.5 14.5 16.5 8.5M7.5 8.5C9.5 6 13 6.5 13.5 8.5S12.5 11.5 11 10.5'),
    path('M12 17.5L12 21'),
    path('M12 21C13 19.5 15 19 17.5 19.5C17 21 14.5 21.5 12 21Z'),
  ],
  hydrangea: () => [
    path(
      'M7 15C4 15.5 2 12.5 3.5 10.5C2.5 8 4.5 5.5 7 6C7.5 3 11.5 2 12.5 4C14.5 2 18 3.5 17.5 6C20.5 5.5 22 8.5 20.5 10.5C22 13 19.5 16 17 15C16.5 17.5 13 18 12 16C11 18 7.5 17.5 7 15Z',
    ),
    path(
      'M8.5 7.5Q10 8.5 8.5 10.5Q7 8.5 8.5 7.5ZM8.5 10.5Q7.5 12 5.5 10.5Q7.5 9 8.5 10.5Q9.5 9 11.5 10.5Q9.5 12 8.5 10.5Z',
    ),
    path(
      'M15 8Q16.5 9 15 11Q13.5 9 15 8ZM15 11Q14 12.5 12 11Q14 9.5 15 11Q16 9.5 18 11Q16 12.5 15 11ZM15 11Q16.5 13 15 14Q13.5 13 15 11Z',
    ),
    path('M12 16L12 21.06'),
    path('M12 21C10.5 18.5 8 18 5.5 19C7 21.5 9.5 22 12 21Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  peony: P(4, ['swing'], swing(ALL, [12, 21.19], 5)),
  hydrangea: P(5, ['swing'], swing(ALL, [12.04, 21.48], 5)),
}
