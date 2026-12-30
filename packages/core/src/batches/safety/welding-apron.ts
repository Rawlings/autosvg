// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'welding-apron': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'welding-apron': () => [
    path('M8.5 3L15.5 3L16 8L19.5 10L19.5 21.5L4.5 21.5L4.5 10L8 8Z'),
    path('M4.5 10L2.5 9'),
    path('M19.5 10L21.5 9'),
    path('M12 11.5L13 14L15.5 15L13 16L12 18.5L11 16L8.5 15L11 14Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'welding-apron': P(4, ['swing'], swing(ALL, [12, 3], 6)),
}
