// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'beard-trimmer': 'beauty',
  mustache: 'beauty',
  goatee: 'beauty',
  'full-beard': 'beauty',
  'beard-comb': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'beard-trimmer': (p) => [
    path('M8.5 9h7l-1 11c-.1 1-1 1.5-2.5 1.5S9.6 21 9.5 20z'),
    rect(7.5, 5.5, 9, 3.5, R(0.75, p, 1.75)),
    path('M8.5 5.5v-3M11 5.5v-3M13 5.5v-3M15.5 5.5v-3'),
    rect(11, 12, 2, 4, R(1, p, 1)),
  ],
  mustache: () => [
    path(
      'M12 9.5C13.5 7.5 16 7.5 17.5 9S19.5 12 21.5 10.5C21 14.5 18.5 16 16 15.5C14 15.2 13 14 12 13C11 14 10 15.2 8 15.5C5.5 16 3 14.5 2.5 10.5C4.5 12 5 10.5 6.5 9S10.5 7.5 12 9.5Z',
    ),
  ],
  goatee: () => [
    path('M4.5 3v7c0 6 3.5 9 5.5 10M19.5 3v7c0 6-3.5 9-5.5 10'),
    path('M8 14.5c0-2 2-2.5 4-1.5c2-1 4-.5 4 1.5z'),
    path('M9.5 17.5h5c0 2-1 4-2.5 4s-2.5-2-2.5-4z'),
    dot(9, 8),
    dot(15, 8),
  ],
  'full-beard': () => [
    path('M5 9C5 5 8 2.5 12 2.5S19 5 19 9'),
    path(
      'M5 9C6 11.5 7.5 12.5 9 12.5C9.5 11 11 10.5 12 11C13 10.5 14.5 11 15 12.5C16.5 12.5 18 11.5 19 9C20 16 17 21.5 12 21.5S4 16 5 9Z',
    ),
    path('M9 12.5C10 15 14 15 15 12.5'),
    dot(9, 7),
    dot(15, 7),
  ],
  'beard-comb': () => [
    path(
      'M12 6.5c2-2 5-2 6 .5c.5 1.5 1.5 2 3 1c-.5 3-2.5 4.5-5.5 4h-7c-3 .5-5-1-5.5-4c1.5 1 2.5.5 3-1c1-2.5 4-2.5 6-.5z',
    ),
    path('M8.5 12v7M10.75 12v7M13 12v7M15.5 12v7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'beard-trimmer': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  mustache: P(1, ['lift'], lift(ALL, [12, 11.76], 1)),
  goatee: P(5, ['swing'], swing([1, 2], [12, 12.5], 6)),
  'full-beard': P(5, ['swing'], swing([1, 2], [12, 9], 6)),
  'beard-comb': P(2, ['swing'], swing(ALL, [12, 12.03], 8)),
}
