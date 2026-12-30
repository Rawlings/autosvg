// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'anatomy-torso-model': 'learning',
  'skeleton-on-stand': 'learning',
  'plant-cell-model': 'learning',
}

export const recipes: Record<string, Recipe> = {
  'anatomy-torso-model': (p) => [
    round(12, 5, 2.5, p),
    path('M12 10C8 10 4.2 11 5 14L6.5 19L17.5 19L19 14C19.8 11 16 10 12 10Z'),
    path('M12 10L12 19'),
    path('M9.5 12.5C8.5 13 8 14.5 8.5 16.5L10 16.5Z'),
    path('M14.5 12.5C15.5 13 16 14.5 15.5 16.5L14 16.5Z'),
    path('M7 21.5L17 21.5'),
    path('M12 19L12 21.5'),
  ],
  'skeleton-on-stand': (p) => [
    path('M8.8 6A3.2 3.2 0 0 1 15.2 6C15.2 7.2 14.7 7.8 13.8 8.2L13.8 9.5L10.2 9.5L10.2 8.2C9.3 7.8 8.8 7.2 8.8 6Z'),
    path('M12 9.5L12 17'),
    path('M7.5 18L7.5 14C7.5 11.2 16.5 11.2 16.5 14L16.5 18'),
    path('M9 15C10.5 14.2 13.5 14.2 15 15'),
    poly(
      [
        [9, 17],
        [15, 17],
        [12, 19.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M12 19.35L12 21.5'),
    path('M7 21.5L17 21.5'),
    dot(11, 6),
    dot(13, 6),
  ],
  'plant-cell-model': (p) => [
    path('M7 3.5L17 3.5L21 8L21 16L17 20.5L7 20.5L3 16L3 8Z'),
    round(15.5, 9.5, 2.5, p),
    dot(15.5, 9.5),
    path('M7 9C9 7.5 11.5 8.5 11 11S12 14 11.5 16S7.5 18.5 6.5 16.5S5 10.5 7 9Z'),
    path('M14.5 16L17 15'),
    dot(11, 6.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'anatomy-torso-model': P(7, ['breathe'], pop([3, 4], [12, 14.5], 0.18)),
  'skeleton-on-stand': P(9, ['rattle'], rattle([0, 1, 2, 3, 4, 7, 8], [12, 19.5], 0.8)),
  'plant-cell-model': P(6, ['pulse'], pop(3, [8.61, 13.03], 0.1)),
}
