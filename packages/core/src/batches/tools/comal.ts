// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  comal: 'tools',
  'citrus-squeezer': 'tools',
  sombrero: 'tools',
}

export const recipes: Record<string, Recipe> = {
  comal: () => [
    path('M2.5 14.5C2.5 11.7 6.8 9.5 12 9.5S21.5 11.7 21.5 14.5S17.2 19.5 12 19.5S2.5 17.3 2.5 14.5Z'),
    path('M7 14C7 12.8 9.2 11.8 12 11.8S17 12.8 17 14S14.8 16.2 12 16.2S7 15.2 7 14Z'),
    path('M9 7C8 5.8 10 4.7 9 3.5'),
    path('M15 7C14 5.8 16 4.7 15 3.5'),
  ],
  'citrus-squeezer': () => [
    path('M3 14L21 14C21 18 18 20.5 15 20.5L9 20.5C6 20.5 3 18 3 14Z'),
    path('M6.5 14C7 9 10 7.5 12 3.5C14 7.5 17 9 17.5 14'),
    path('M12 3.5C10.5 8 10 11 10 14'),
    path('M12 3.5C13.5 8 14 11 14 14'),
  ],
  sombrero: () => [
    path('M8 15L9.7 6.5C10.2 4 13.8 4 14.3 6.5L16 15'),
    path('M8.29 13.56C5.5 13.5 3.7 12.8 2.5 11C1.5 16 6 18.5 12 18.5S22.5 16 21.5 11C20.3 12.8 18.5 13.5 15.71 13.56'),
    path('M8.5 12.5C10.5 13.5 13.5 13.5 15.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  comal: P(4, ['rattle'], rattle([0, 1], [12, 14.5], 1)),
  'citrus-squeezer': P(4, ['press'], press([1, 2, 3], [12, 14], 1)),
  sombrero: P(3, ['lift'], lift(ALL, [12, 18.5], 1.2)),
}
