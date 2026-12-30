// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'leather-hide': 'industry',
  'tanning-rack': 'industry',
  'cobbler-anvil': 'industry',
  'glove-mold': 'industry',
  'hat-block': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'leather-hide': () => [
    path(
      'M10 3.5C11 4.2 13 4.2 14 3.5L14.8 6.7C16.5 7.2 18 6.7 19.2 5.2L21 7.5C19 9 18.3 10.3 18.3 12S19 15 21 16.5L19.2 18.8C18 17.3 16.5 16.8 14.8 17.3L14 20.5C13 19.8 11 19.8 10 20.5L9.2 17.3C7.5 16.8 6 17.3 4.8 18.8L3 16.5C5 15 5.7 13.7 5.7 12S5 9 3 7.5L4.8 5.2C6 6.7 7.5 7.2 9.2 6.7Z',
    ),
  ],
  'tanning-rack': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path(
      'M8 7.5C10.5 8.8 13.5 8.8 16 7.5C15.2 10.5 15.2 13.5 16.5 16.5C13.5 15.2 10.5 15.2 7.5 16.5C8.8 13.5 8.8 10.5 8 7.5Z',
    ),
    path('M3.44 3.44L8 7.5'),
    path('M20.56 3.44L16 7.5'),
    path('M3.44 20.56L7.5 16.5'),
    path('M20.56 20.56L16.5 16.5'),
  ],
  'cobbler-anvil': (p) => [
    path(
      'M3.5 4.5L17.5 4.5C22 4.5 22 9 17.5 9.5C14.5 9.9 13 10.5 12 12.5L6 12.5C6 10.5 5 10 4.2 9C3.6 8 3.5 6.5 3.5 4.5Z',
    ),
    path('M8 12.5L8 17.5'),
    path('M11 12.5L11 17.5'),
    rect(4, 17.5, 14, 3, R(1, p, 1.5)),
  ],
  'glove-mold': (p) => [
    path(
      'M8.5 17.5L8.5 14.5L5.5 10.5C4.5 9 6.5 7.5 7.8 8.8L9.5 10.5L9.5 5.5C9.5 3.5 11.7 3.5 11.7 5.5L11.7 10L11.7 4.5C11.7 2.5 13.9 2.5 13.9 4.5L13.9 10L13.9 5.5C13.9 3.5 16.1 3.5 16.1 5.5L16.1 10.5L16.1 8C16.1 6 18.3 6 18.3 8L18.3 13.5C18.3 15 17.5 16 16.5 17.5Z',
    ),
    rect(6.5, 17.5, 12, 3.5, R(1, p, 1.75)),
  ],
  'hat-block': (p) => [
    path('M5.5 12.5C5.5 6.5 8 3.5 12 3.5S18.5 6.5 18.5 12.5C14.5 13.8 9.5 13.8 5.5 12.5Z'),
    path('M10 13.39L10 18'),
    path('M14 13.39L14 18'),
    rect(6, 18, 12, 3, R(1, p, 1.5)),
    path('M5.85 9C9.5 10.2 14.5 10.2 18.15 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'leather-hide': P(1, ['wobble'], swing(ALL, [12, 12], 5)),
  'tanning-rack': P(6, ['stretch'], pop(1, [12, 12], 0.1)),
  'cobbler-anvil': P(4, ['tap'], press(0, [12.19, 8.5], 1)),
  'glove-mold': P(2, ['dip'], lift(ALL, [11.86, 21], 1)),
  'hat-block': P(5, ['turn'], swing(ALL, [12, 21], 5)),
}
