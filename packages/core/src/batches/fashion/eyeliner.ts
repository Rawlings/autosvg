// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  eyeliner: 'fashion',
  scarf: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  eyeliner: (p) => [
    path('M3 17C6 13 11.5 12.5 15 15.5L21.5 12.5'),
    path('M3 17C6 20.5 12 20.5 15 15.5'),
    round(9, 17, 1.5, p),
    path('M18.5 4.5L21.5 7.5L15.5 13.5L12 14L12.5 10.5Z'),
  ],
  scarf: () => [
    path('M7 3C9 5.5 15 5.5 17 3C19 4 19.5 7.5 18 9.5C15 12.5 9 12.5 6 9.5C4.5 7.5 5 4 7 3Z'),
    path('M9.14 11.33L7 19L12 19L13.95 11.56'),
    path('M13.43 13.84L15 19L19.5 19L17.25 10.14'),
    path('M8 19L8 21.5'),
    path('M11 19L11 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  eyeliner: P(4, ['press'], press(3, [16.75, 9.25], 1)),
  scarf: P(5, ['swing'], swing([1, 2, 3, 4], [12, 10], 6)),
}
