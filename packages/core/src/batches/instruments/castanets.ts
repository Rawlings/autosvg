// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  castanets: 'instruments',
  shekere: 'instruments',
  kalimba: 'instruments',
  handpan: 'instruments',
  'agogo-bell': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  castanets: (p) => [
    path('M4 13c0-5 3-8 6-8s4 3 4 8c0 3-2 6-5 6s-5-3-5-6z'),
    path('M13.49 8.14C17.5 8 20.5 11 20.5 15C20.5 18 18.5 20.5 16 20.5C14.5 20.5 13.5 20 11.94 17.86'),
    round(9.5, 8.5, 1, p),
    path('M10 5c1-3 5-3 7-.5'),
  ],
  shekere: () => [
    path('M10 3L14 3L14 8C18 9 20 11.5 20 15C20 19 16.5 21.5 12 21.5S4 19 4 15C4 11.5 6 9 10 8Z'),
    path('M4.67 11.84L8.5 16L12 12L15.5 16L19.33 11.84'),
    path('M5.5 19L8.5 16L12 20L15.5 16L18.5 19'),
  ],
  kalimba: (p) => [
    rect(4, 2.5, 16, 19, R(4, p, 8)),
    path('M8 6v8M12 6v10M16 6v8'),
    path('M4 9L20 9'),
    round(12, 19, 1, p),
  ],
  handpan: (p) => [
    path('M2.5 13C2.5 9 7.5 5.5 12 5.5S21.5 9 21.5 13C21.5 16 16.5 18.5 12 18.5S2.5 16 2.5 13Z'),
    path('M2.5 13C4.5 15 8.5 15.5 12 15.5S19.5 15 21.5 13'),
    round(12, 9.5, 1.5, p),
    dot(7, 11.5),
    dot(17, 11.5),
  ],
  'agogo-bell': () => [
    path('M4 3.5L10 3.5L8.5 13.5L5.5 13.5Z'),
    path('M13.5 7L20.5 7L18.5 14.5L15.5 14.5Z'),
    path('M7 13.5L7 15.5C7 22.5 17 22.5 17 15.5L17 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  castanets: P(4, ['press'], press(1, [16.22, 14.32], 1)),
  shekere: P(3, ['rattle'], swing(ALL, [12, 3], 10)),
  kalimba: P(4, ['boil'], pop(1, [12, 6], 0.1)),
  handpan: P(5, ['boil'], pop(2, [12, 9.5], 0.25)),
  'agogo-bell': P(3, ['press'], press(0, [7, 8.5], 1), press(1, [17, 10.75], -1)),
}
