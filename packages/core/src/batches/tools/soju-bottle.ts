// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'soju-bottle': 'tools',
  'makgeolli-kettle': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'soju-bottle': () => [
    path(
      'M10 2.5L14 2.5L14 7.5C14 9 17 9.5 17 12L17 20C17 20.8 16.3 21.5 15.5 21.5L8.5 21.5C7.7 21.5 7 20.8 7 20L7 12C7 9.5 10 9 10 7.5Z',
    ),
    path('M10 5L14 5'),
    rect(7, 13, 10, 5, 0),
  ],
  'makgeolli-kettle': () => [
    path(
      'M6 9L17 9C18 11 18.5 13 18.5 15.5C18.5 18.5 16.5 20.5 15 20.5L8 20.5C6 20.5 4.5 18.5 4.5 15.5C4.5 13 5 11 6 9Z',
    ),
    path('M7 9C7 5.5 9 3.5 11.5 3.5S16 5.5 16 9'),
    path('M18.2 12.5L21.5 9'),
    path('M4.8 12.5C1.8 12.5 1.8 17.5 4.77 17.57'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'soju-bottle': P(3, ['tip'], swing(ALL, [17, 21.5], 12)),
  'makgeolli-kettle': P(4, ['tip'], swing(ALL, [12.02, 20.5], 7)),
}
