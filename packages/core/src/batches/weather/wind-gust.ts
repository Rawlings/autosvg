// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wind-gust': 'weather',
  'tree-bending': 'weather',
}

export const recipes: Record<string, Recipe> = {
  'wind-gust': () => [
    path('M3 8h8c1.4 0 2.5-1 2.5-2.3S12.4 3.5 11 3.5S9 4.3 8.8 5.2'),
    path('M3 12h15c1.7 0 3-1.2 3-2.8S19.7 6.5 18.2 6.5s-2.4.9-2.6 1.9'),
    path('M3 16h10c1.4 0 2.5 1 2.5 2.3S14.4 20.5 13 20.5s-2-.8-2.2-1.7'),
  ],
  'tree-bending': () => [
    path('M6.5 20.5C6.5 16.5 9 13.5 13.5 12'),
    path('M11.5 8.5C11 5.5 14 3.5 16.5 4.8C19.5 4.3 21.8 7 20.5 9C22 11 19.5 13.5 17 12.3C14.5 13.5 12 11.5 11.5 8.5Z'),
    path('M3 20.5L14 20.5'),
    path('M3 6L7.5 6'),
    path('M3 10.5L6 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wind-gust': P(3, ['flow'], ...stagger([0, 1, 2], { x: 1, y: 0 })),
  'tree-bending': P(5, ['bend'], swing([0, 1], [6.5, 20.5], 5)),
}
