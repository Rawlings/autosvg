// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'horse-trailer': 'sport',
  'carabiner-quickdraw': 'sport',
  'climbing-rope': 'sport',
  'climbing-hold': 'sport',
  'climbing-wall': 'sport',
  piton: 'sport',
  'belay-device': 'sport',
  'climbing-cam': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'horse-trailer': (p) => [
    path('M3 17.5L3 8C3 5.5 6 3.5 11 3.5S19 5.5 19 8L19 17.5Z'),
    path('M8 12C8 15.5 9 17 11 17S14 15.5 14 12'),
    path('M3 9.5L19 9.5'),
    path('M19 15L21 15'),
    round(7, 19, 2, p),
    round(15, 19, 2, p),
  ],
  'carabiner-quickdraw': () => [
    path('M8 5C8 1.5 17 1.5 17 5C17 7.5 15 9.5 13.5 9.5L10.5 9.5C9 9.5 8 7 8 5Z'),
    path('M8 19C8 22.5 17 22.5 17 19C17 16.5 15 14.5 13.5 14.5L10.5 14.5C9 14.5 8 17 8 19Z'),
    path('M10.8 9.5L10.8 14.5'),
    path('M13.2 9.5L13.2 14.5'),
  ],
  'climbing-rope': (p) => [
    path('M9.5 8C5 10 3.5 14 4.5 17.5C6 22.5 18 22.5 19.5 17.5C20.5 14 19 10 14.5 8'),
    path('M10.5 10C7.5 13 7 18.5 12 18.5S16.5 13 13.5 10'),
    rect(9.5, 6, 5, 4, R(1, p, 2)),
    path('M10.5 6C9.5 1 14.5 1 13.5 6'),
  ],
  'climbing-hold': (p) => [
    path('M4 15C2.5 11.5 5 7 8 6.5C10 6.2 10.5 7.5 12.5 7S16 3.5 18.5 6S22 13 20 16S14 19.5 11 19S5 18 4 15Z'),
    round(12, 13.5, 2.5, p),
    path('M7 10.5C8 9 9 8.5 10.5 8.5'),
  ],
  'climbing-wall': () => [
    path('M4 21.5L4 8.5L9 2.5L20 2.5L20 21.5'),
    path('M2.5 21.5L21.5 21.5'),
    path('M8 10.5C8 8 11.5 8 11.5 10.5Z'),
    path('M13.5 7C13.5 9.5 17 9.5 17 7Z'),
    path('M13 14.5C13 12 16.5 12 16.5 14.5Z'),
    path('M7.5 16C7.5 18.5 11 18.5 11 16Z'),
  ],
  piton: (p) => [
    poly(
      [
        [4, 4.5],
        [10.5, 4.5],
        [23, 9.5],
        [10.5, 11.5],
        [10.5, 16.5],
        [7.5, 20],
        [4, 16.5],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(7.5, 15, 1.5, p),
  ],
  'belay-device': (p) => [
    path(
      'M12 2.5C15.5 2.5 18 5.2 18 8.5C18 11 16.5 13 14.8 14C15.8 14.8 16.5 16 16.5 17.5C16.5 20 14.5 21.5 12 21.5S7.5 20 7.5 17.5C7.5 16 8.2 14.8 9.2 14C7.5 13 6 11 6 8.5C6 5.2 8.5 2.5 12 2.5Z',
    ),
    round(12, 8.5, 3, p),
    round(12, 17.5, 1.5, p),
  ],
  'climbing-cam': (p) => [
    path('M10.5 8L4 9.5C3 5.5 6 2.5 10.5 3Z'),
    path('M13.5 8L20 9.5C21 5.5 18 2.5 13.5 3Z'),
    round(12, 8, 1.5, p),
    path('M12 9.5L12 17.5'),
    path('M8 14L16 14'),
    round(12, 19.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'horse-trailer': P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'carabiner-quickdraw': P(4, ['swing'], swing(ALL, [12.5, 2.38], 8)),
  'climbing-rope': P(4, ['swing'], swing(ALL, [12, 2.25], 6)),
  'climbing-hold': P(3, ['rattle'], rattle(ALL, [12.31, 12.09], 0.8)),
  'climbing-wall': P(6, ['pop'], pop([2, 3, 4, 5], [12.25, 12.44], 0.2)),
  piton: P(2, ['press'], press(ALL, [4, 12.01], 1.2)),
  'belay-device': P(3, ['swing'], swing(ALL, [12, 2.5], 8)),
  'climbing-cam': P(6, ['press'], press(4, [12, 14], 1.2)),
}
