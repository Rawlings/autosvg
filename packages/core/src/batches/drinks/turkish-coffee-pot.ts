// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'turkish-coffee-pot': 'drinks',
  'tea-glass': 'drinks',
  'arabic-coffee-pot': 'drinks',
  samovar: 'drinks',
}

export const recipes: Record<string, Recipe> = {
  'turkish-coffee-pot': () => [
    path(
      'M6 7.5L14 7.5C14 10.5 13 11.5 13 12.5S16 16 16 18.5C16 20.5 15 21.5 13.5 21.5L6.5 21.5C5 21.5 4 20.5 4 18.5C4 16 7 14 7 12.5S6 10.5 6 7.5Z',
    ),
    path('M13.73 9.94L20.5 5.5'),
    path('M6 7.5L4 6.5'),
    path('M8.5 4.5C7.5 3.5 9.5 3.5 8.5 2.5'),
  ],
  'tea-glass': () => [
    path('M7 4L17 4C17 8 14.5 9 14.5 11S17 14 17 18L7 18C7 14 9.5 13 9.5 11S7 8 7 4Z'),
    path('M3 18h18c-1 2-3 3-5 3H8c-2 0-4-1-5-3z'),
    path('M8.2 8L15.8 8'),
  ],
  'arabic-coffee-pot': () => [
    path(
      'M10 9L16 9C16 11.5 14 12 14 13.5S18 15.5 18 18.5C18 20 17 21 15.5 21L10.5 21C9 21 8 20 8 18.5C8 15.5 12 15 12 13.5S10 11.5 10 9Z',
    ),
    path('M10 9C10 6 12 5.5 13 3C14 5.5 16 6 16 9'),
    path('M10.76 11.31C6 11 5.5 7 3.5 5C7.5 5 8.5 8.5 10 9'),
    path('M15.89 9.97C21 10 22 15 17.92 17.78'),
  ],
  samovar: (p) => [
    path('M7 8L17 8L17 15C17 17 15 18.5 12 18.5S7 17 7 15Z'),
    path('M9 8c0-2 1-3 3-3s3 1 3 3'),
    rect(10, 2.5, 4, 2.5, R(1, p, 1.25)),
    path('M12 18.5L12 21.5M8 21.5L16 21.5'),
    path('M7 10C4 10 3 11.5 3 14M17 10C20 10 21 11.5 21 14'),
    round(12, 12, 1, p),
    path('M12 13L12 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'turkish-coffee-pot': P(4, ['rattle'], lift(3, [8.5, 3.5], 1)),
  'tea-glass': P(3, ['swing'], swing([0, 2], [12, 18], 6)),
  'arabic-coffee-pot': P(4, ['swing'], swing(ALL, [11.97, 12], 8)),
  samovar: P(7, ['flicker'], flicker([1, 2], [12, 8])),
}
