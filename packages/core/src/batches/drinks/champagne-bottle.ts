// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'champagne-bottle': 'drinks',
  'cognac-snifter': 'drinks',
  'wine-barrel': 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'champagne-bottle': () => [
    path(
      'M8 7L12 7L12 10C12 12 15 13 15 15.5L15 20C15 20.8 14.3 21.5 13.5 21.5L6.5 21.5C5.7 21.5 5 20.8 5 20L5 15.5C5 13 8 12 8 10Z',
    ),
    path('M5 17L15 17'),
    path('M8 9.5L12 9.5'),
    path('M14 6.5C14 4.7 15 3.5 16.5 3.5S19 4.7 18.5 6Z'),
    dot(10, 3.5),
    dot(13.5, 9),
  ],
  'cognac-snifter': () => [
    path('M8 4L16 4C17.5 6 19 8.5 19 11C19 14.5 16 17 12 17S5 14.5 5 11C5 8.5 6.5 6 8 4Z'),
    path('M12 17L12 21'),
    path('M8 21L16 21'),
    path('M5.22 12.5C7.5 11.5 9.5 13.5 12 12.5S16.5 11.5 18.78 12.5'),
  ],
  'wine-barrel': (p) => [
    path('M7 3L17 3C19.5 5.5 20.5 8.5 20.5 12S19.5 18.5 17 21L7 21C4.5 18.5 3.5 15.5 3.5 12S4.5 5.5 7 3Z'),
    path('M4.64 6.5L19.36 6.5'),
    path('M4.64 17.5L19.36 17.5'),
    path('M9.5 6.5C8.5 10 8.5 14 9.5 17.5M14.5 6.5C15.5 10 15.5 14 14.5 17.5'),
    round(12, 12, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'champagne-bottle': P(6, ['pop'], lift(3, [16.32, 5], 1)),
  'cognac-snifter': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'wine-barrel': P(5, ['rattle'], swing(ALL, [12, 21], 8)),
}
