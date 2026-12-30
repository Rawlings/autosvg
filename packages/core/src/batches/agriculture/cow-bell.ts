// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cow-bell': 'agriculture',
  'ear-tag': 'agriculture',
  'branding-iron': 'agriculture',
  'shepherd-crook': 'agriculture',
  bridle: 'agriculture',
  'horse-bit': 'agriculture',
  lasso: 'agriculture',
  'curry-comb': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'cow-bell': (p) => [
    path('M8 8.5L16 8.5L19 18.5L5 18.5Z'),
    path('M9.5 8.5L9.5 5.5C9.5 2.2 14.5 2.2 14.5 5.5L14.5 8.5'),
    round(12, 20, 1, p),
    path('M7 11.5L17 11.5'),
  ],
  'ear-tag': (p) => [
    path('M10 3.5C10 2 14 2 14 3.5L14 8L18 11L18 19C18 20 17 21 16 21L8 21C7 21 6 20 6 19L6 11L10 8Z'),
    round(12, 5.5, 1, p),
    path('M9 14L15 14'),
    path('M9 17L15 17'),
  ],
  'branding-iron': (p) => [
    round(8, 16, 5.5, p),
    path('M6.5 18.5L6.5 13.5L8.5 13.5C10.5 13.5 10.5 16.5 8.5 16.5L6.5 16.5'),
    path('M11.89 12.11L18.5 5.5'),
    path('M16.5 3.5L20.5 7.5'),
  ],
  'shepherd-crook': () => [path('M7.5 21.5L7.5 7C7.5 1 16.5 1 16.5 7C16.5 9 15 10.5 13 10')],
  bridle: (p) => [
    path('M8 21C8 16 9 15 11.5 13L6 15C4 15.5 2.5 13 4 11.5L11 6L12 3L14.5 6C18.5 7.5 20 12 20 21Z'),
    path('M6.8 9.3L9.5 14'),
    path('M14.5 6L9.5 14'),
    round(9.5, 14, 1.5, p),
    path('M9.5 15.5C10.5 19 14.5 19.5 19.84 16.51'),
  ],
  'horse-bit': (p) => [
    path('M7.5 5L7.5 19'),
    path('M16.5 5L16.5 19'),
    path('M7.5 8C1 8 1 16 7.5 16'),
    path('M16.5 8C23 8 23 16 16.5 16'),
    path('M7.5 12L10.5 12M13.5 12L16.5 12'),
    round(12, 12, 1.5, p),
  ],
  lasso: (p) => [
    path('M20 9C20 12.5 16 15 11 15S3 12.5 3 9S7 3 11.5 3S20 5.5 20 9Z'),
    path('M16.63 13.75C14.5 15.5 15.5 17.5 17 18.5S19 20.5 18 21.5'),
    round(17, 13.5, 1, p),
  ],
  'curry-comb': (p) => [
    path('M7 10C7 3 17 3 17 10'),
    rect(3, 10, 18, 6, R(3, p, 3)),
    path('M6 16L6 20'),
    path('M10 16L10 20'),
    path('M14 16L14 20'),
    path('M18 16L18 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cow-bell': P(4, ['swing'], swing(ALL, [12, 3], 12)),
  'ear-tag': P(4, ['swing'], swing(ALL, [12, 4], 10)),
  'branding-iron': P(4, ['press'], press(ALL, [2.5, 21.5], 1.5)),
  'shepherd-crook': P(1, ['swing'], swing(ALL, [7.5, 21.5], 6)),
  bridle: P(5, ['swing'], swing(ALL, [14, 21], 5)),
  'horse-bit': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  lasso: P(3, ['swing'], swing(ALL, [17, 21], 8)),
  'curry-comb': P(6, ['rattle'], rattle(ALL, [12, 12.38], 0.8)),
}
