// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'paella-pan': 'food',
  'tapas-plate': 'food',
  'jamon-stand': 'food',
  'chorizo-link': 'food',
}

export const recipes: Record<string, Recipe> = {
  'paella-pan': (p) => [
    round(12, 12, 7.5, p),
    path('M4.9 9.6C1.7 9.5 1.7 14.5 4.9 14.4'),
    path('M19.1 9.6C22.3 9.5 22.3 14.5 19.1 14.4'),
    path('M9.5 12C8 9 11 7 13 8.5C12.2 8.5 11 9.5 12 11Z'),
    round(14.5, 14, 2, p),
    dot(9.5, 15.5),
  ],
  'tapas-plate': (p) => [
    path('M2.5 16.5L21.5 16.5C20.5 19 19 20.5 17 20.5L7 20.5C5 20.5 3.5 19 2.5 16.5Z'),
    round(7.5, 13.5, 2.5, p),
    round(11.5, 9.5, 2.5, p),
    path('M3.5 16.5L5.7 15.3'),
    path('M13.3 7.7L17 4'),
    path('M13 16.5L13 14.5C13 11.5 19.5 11.5 19.5 14.5L19.5 16.5'),
  ],
  'jamon-stand': () => [
    path('M13.5 6.5C10 7 4 8 3.5 12S7.5 17 10.5 15.5C14 13.7 14 11 16.5 9L20 6L18 3.5Z'),
    path('M18 3.5L21 6.5'),
    path('M7 16.13L7 21'),
    path('M16 9.73L16 21'),
    path('M3 21L20 21'),
    path('M6 12C6 10.5 7.5 9.5 9.5 9.5'),
  ],
  'chorizo-link': () => [
    path(
      'M5 4.5C2.5 8 2.5 13 4.5 16S9 20.5 12 20.5S17.5 19 19.5 16S21.5 8 19 4.5C17.8 3 15 4 15.5 6C16.7 9 17 11.5 15.5 13.5C14.5 14.9 13.5 15.5 12 15.5S9.5 14.9 8.5 13.5C7 11.5 7.3 9 8.5 6C9 4 6.2 3 5 4.5Z',
    ),
    path('M6.49 3.78L7 2.8'),
    path('M17.51 3.78L17 2.8'),
    path('M6 15.5L8.64 13.69'),
    path('M18 15.5L15.36 13.69'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'paella-pan': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'tapas-plate': P(6, ['bounce'], lift([1, 2, 4], [11, 16], 1)),
  'jamon-stand': P(6, ['bounce'], lift([0, 1, 5], [12.23, 9.83], 0.8)),
  'chorizo-link': P(5, ['swing'], swing(ALL, [12, 2.8], 8)),
}
