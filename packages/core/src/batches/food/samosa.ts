// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  samosa: 'food',
  naan: 'food',
  dosa: 'food',
}

export const recipes: Record<string, Recipe> = {
  samosa: () => [
    path('M12 3.5C15 9 18 13.5 21 18C21.5 19.5 20 20.5 12 20.5S2.5 19.5 3 18C6 13.5 9 9 12 3.5Z'),
    path('M12 3.5C10 9.5 12 14 17.5 16.5'),
    path('M6.5 17.5L8 16.5L9.5 17.5L11 16.5L12.5 17.5'),
  ],
  naan: () => [
    path('M4 3C9 2 15 4.5 18 9S21.5 18.5 18 20.5S8.5 20.5 6 16S2.5 7.5 4 3Z'),
    path('M10.5 8.5C11.5 7.7 13 8.5 12.5 9.5S10 10 10.5 8.5Z'),
    path('M8.5 13.5C10 13 11 14.5 10 15.3S7.5 14.5 8.5 13.5Z'),
    path('M14 14.5C15 14 16 15 15.5 16S13.5 16 14 14.5Z'),
  ],
  dosa: () => [
    path('M6.5 9C11.5 9 17 9.5 21.5 11.5C17.5 15.5 12.5 17 6.5 17C1.5 17 1.5 9 6.5 9Z'),
    path('M6.5 9C10 9 10.5 14 7.5 14.5C5.5 14.8 4.7 12 6.5 11.7'),
    path('M2.5 20L21.5 20'),
    path('M14.5 3L21 3C21 5 19.6 6.2 17.75 6.2S14.5 5 14.5 3Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  samosa: P(3, ['bounce'], lift(ALL, [12, 20.5], 1)),
  naan: P(4, ['bounce'], lift(ALL, [11.87, 12.03], 1)),
  dosa: P(4, ['bounce'], lift([0, 1], [12.13, 13], 1)),
}
