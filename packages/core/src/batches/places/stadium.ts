// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stadium: 'places',
}

export const recipes: Record<string, Recipe> = {
  stadium: (p) => [
    path('M2.5 12.5C2.5 10.3 6.8 8.5 12 8.5S21.5 10.3 21.5 12.5S17.2 16.5 12 16.5S2.5 14.7 2.5 12.5Z'),
    path('M2.5 12.5L2.5 17C2.5 19.2 6.8 21 12 21S21.5 19.2 21.5 17L21.5 12.5'),
    path('M6.5 12.5C6.5 11.5 9 10.7 12 10.7S17.5 11.5 17.5 12.5S15 14.3 12 14.3S6.5 13.5 6.5 12.5Z'),
    path('M5 9.84L5 5.5'),
    path('M19 9.84L19 5.5'),
    rect(3, 3, 4.5, 2.5, R(0.5, p, 1.25)),
    rect(16.5, 3, 4.5, 2.5, R(0.5, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stadium: P(7, ['flicker'], flicker([5, 6], [12, 4])),
}
