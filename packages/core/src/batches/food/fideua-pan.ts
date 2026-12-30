// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fideua-pan': 'food',
  'migas-bowl': 'food',
  ensaimada: 'food',
}

export const recipes: Record<string, Recipe> = {
  'fideua-pan': (p) => [
    path('M5 12c0-4 3-7 7-7s7 3 7 7-3 7-7 7-7-3-7-7z'),
    path('M5.2 9.57C2.2 9.5 2.2 14.5 5.2 14.43'),
    path('M18.8 9.57C21.8 9.5 21.8 14.5 18.8 14.43'),
    path(
      'M8.5 11C9.5 9 10.5 10 10 11.5M13 8.5C15 8.5 15 10.5 13.05 11.67M9 14.5C10.5 13.5 11.5 14.5 11 16M14 14C15.5 13.5 16 15 15 16',
    ),
    round(12.5, 12.5, 1, p),
  ],
  'migas-bowl': (p) => [
    path('M3 11.5L21 11.5C21 15.5 18 18.5 15 19.5L9 19.5C6 18.5 3 15.5 3 11.5Z'),
    path('M5 11.5C4.5 9.5 7 7.5 8.5 9C9 6.5 12 5.5 13 8C15 6 18 7.5 17.5 9.5C19 9 20 10 19 11.5'),
    path('M9 21.5L15 21.5'),
    round(9, 4, 1, p),
  ],
  ensaimada: () => [
    path('M12 3.5C17.5 3.5 21.5 7 21.5 12S17.5 20.5 12 20.5S2.5 17 2.5 12S6.5 3.5 12 3.5Z'),
    path('M21.13 9.46C19 7.5 16 6.5 12.5 7C8 7.5 6.5 11 7.5 13.5S11.5 17 14 16S17 13 16 11.5S12.5 10 12.5 12'),
    dot(6, 9.5),
    dot(17, 16.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fideua-pan': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'migas-bowl': P(4, ['bounce'], lift(1, [12.17, 11.5], 1)),
  ensaimada: P(4, ['swing'], swing(ALL, [12, 12], 10)),
}
