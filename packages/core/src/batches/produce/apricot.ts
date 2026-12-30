// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  apricot: 'produce',
  plum: 'produce',
}

export const recipes: Record<string, Recipe> = {
  apricot: () => [
    path('M12 7.5C15 5.5 20.5 7 20.5 13C20.5 18 16.5 21.5 12 21.5S3.5 18 3.5 13C3.5 7 9 5.5 12 7.5Z'),
    path('M12 7.5C9 10.5 8.5 17 12 21.5'),
    path('M12 7.5C12 5.5 12 4 11 2.5'),
    path('M12 6c1-3 4-4 7-3-1 3-4 4-7 3z'),
  ],
  plum: () => [
    path('M12 6C17 6 19.5 10 19.5 14.5S16.5 21.5 12 21.5S4.5 19 4.5 14.5S7 6 12 6Z'),
    path('M12 6C15 9.5 15.5 17.5 12 21.5'),
    path('M12 6C12 4 13 2.5 15 2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  apricot: P(4, ['bob'], swing(ALL, [12, 2.5], 8)),
  plum: P(3, ['bob'], swing(ALL, [12, 2], 8)),
}
