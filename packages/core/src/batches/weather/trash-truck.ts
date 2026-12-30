// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'trash-truck': 'weather',
  'leaf-energy': 'weather',
  'water-tap': 'weather',
}

export const recipes: Record<string, Recipe> = {
  'trash-truck': (p) => [
    poly(
      [
        [2.5, 8.5],
        [6.5, 4.5],
        [14, 4.5],
        [14, 15.5],
        [2.5, 15.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M5.7 9.8A2.8 2.8 0 0 1 10.7 8.5M10.9 6.8L10.7 8.6L9.12 7.47M11 10.2A2.8 2.8 0 0 1 6 11.5M5.8 13.2L6 11.4L7.58 12.53',
    ),
    poly(
      [
        [16, 8.5],
        [19, 8.5],
        [21.5, 12],
        [21.5, 15.5],
        [16, 15.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M12 15.5L17.5 15.5'),
    round(6.5, 18, 2.5, p),
    round(17.5, 18, 2.5, p),
  ],
  'leaf-energy': () => [
    path('M5 19C4 10 9 4 20 4c0 11-6 16-15 15z'),
    path('M13 7.5L9 12.5L14 12.5L10 17'),
    path('M5 19L3 21'),
  ],
  'water-tap': () => [
    path('M4.5 8L12.5 8C17 8 19.5 10 19.5 14L15.5 14C15.5 12 14.5 11.5 12.5 11.5L4.5 11.5Z'),
    path('M9.5 8L9.5 4'),
    path('M6.5 4L12.5 4'),
    path('M17.5 16.5C18.5 17.7 19 18.4 19 19A1.5 1.5 0 0 1 16 19C16 18.4 16.5 17.7 17.5 16.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'trash-truck': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'leaf-energy': P(3, ['flicker'], flicker(1, [11.5, 12.25])),
  'water-tap': P(4, ['lift'], lift(3, [17.5, 18.5], 1)),
}
