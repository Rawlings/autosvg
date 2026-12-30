// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  kayak: 'transport',
}

export const recipes: Record<string, Recipe> = {
  kayak: (p) => [
    path('M12 2.5C14.5 5.5 15.5 8.5 15.5 12S14.5 18.5 12 21.5C9.5 18.5 8.5 15.5 8.5 12S9.5 5.5 12 2.5Z'),
    round(12, 12, 2, p),
    path('M5 15.5L10.21 12.89'),
    path('M13.79 11.11L19 8.5'),
    path('M5 15.5C4 14 2 15 2.5 17C3 19 5.5 18 5 15.5Z'),
    path('M19 8.5C20 10 22 9 21.5 7C21 5 18.5 6 19 8.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  kayak: P(6, ['swing'], swing([2, 3, 4, 5], [12, 12], 14)),
}
