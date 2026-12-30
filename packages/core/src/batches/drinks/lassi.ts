// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  lassi: 'drinks',
  'chai-glass': 'drinks',
  'chai-kettle': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  lassi: () => [
    path('M6 8.5L7.5 20C7.6 21 8.5 21.5 9.5 21.5L14.5 21.5C15.5 21.5 16.4 21 16.5 20L18 8.5'),
    path('M6 8.5C6 5.5 10 5.5 10.5 7.5C11 5 14.5 5 15 7.5C16 6 18 6.5 18 8.5C14 10 10 10 6 8.5Z'),
    path('M12.99 5.64L17 2.5'),
    path('M10 14.5C11.5 13 13 16 14.5 14.5'),
  ],
  'chai-glass': (p) => [
    poly(
      [
        [6, 8.5],
        [18, 8.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M10 14L10.5 19'),
    path('M14 14L13.5 19'),
    path('M6.55 12L17.45 12'),
    path('M9.5 5.5C8.5 4.3 10.5 3.7 9.5 2.5'),
    path('M14.5 5.5C13.5 4.3 15.5 3.7 14.5 2.5'),
  ],
  'chai-kettle': (p) => [
    path('M8.5 10L19.5 10L20.5 19.5C20.5 20.5 19.7 21.5 18.5 21.5L9.5 21.5C8.3 21.5 7.5 20.5 7.5 19.5Z'),
    path('M9.5 10C9.5 7 18.5 7 18.5 10'),
    round(14, 6.5, 1, p),
    path('M7.77 16.98C5 16 5.5 11 4 9'),
    path('M10 7.5C10 1 18 1 18 7.5'),
    path('M8.13 13.5L19.87 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  lassi: P(4, ['bounce'], lift([1, 2], [12, 9.63], 1)),
  'chai-glass': P(6, ['boil'], rattle([4, 5], [12, 5.5], 0.8)),
  'chai-kettle': P(6, ['boil'], rattle(ALL, [12.25, 21.5], 0.8)),
}
