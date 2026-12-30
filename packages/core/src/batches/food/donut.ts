// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  donut: 'food',
  cookie: 'food',
  muffin: 'food',
  pie: 'food',
  pancakes: 'food',
  waffle: 'food',
  pizza: 'food',
  burger: 'food',
  hotdog: 'food',
  sandwich: 'food',
}

export const recipes: Record<string, Recipe> = {
  donut: (p) => [
    round(12, 12, 8.5, p),
    round(12, 12, 2.5, p),
    path(
      'M3.5 12C3.5 14 5 15 6.5 14C8 13 8.5 16.5 10.5 16.5S12.5 15 14.5 15.5C17 16 16.5 13.5 18 13.5S19.5 14 20.5 12',
    ),
  ],
  cookie: () => [
    path(
      'M12 3.5C7.3 3.5 3.5 7.3 3.5 12S7.3 20.5 12 20.5S20.5 16.7 20.5 12C18 12.5 16 11 16.5 8.5C14 9 11.5 6.5 12 3.5z',
    ),
    dot(8, 10),
    dot(10, 15.5),
    dot(15, 15),
    dot(12, 11.5),
  ],
  muffin: () => [
    path('M7 12.5C4.5 12.5 3.5 11 4 9.5C4.5 6 8 4 12 4S19.5 6 20 9.5C20.5 11 19.5 12.5 17 12.5z'),
    path('M5.56 12.3L7.5 20.5L16.5 20.5L18.44 12.3'),
    path('M9.5 12.5L10.5 20.5'),
    path('M14.5 12.5L13.5 20.5'),
  ],
  pie: () => [
    path('M6 12.5C5.5 8 8.5 6 12 6S18.5 8 18 12.5'),
    path(
      'M3 12.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 3 0',
    ),
    path('M4.5 14L6.5 19L17.5 19L19.5 14'),
    path('M10 9L11 10.5'),
    path('M14 9L13 10.5'),
  ],
  pancakes: (p) => [
    rect(4, 8, 16, 4, R(2, p, 2)),
    rect(4, 12, 16, 4, R(2, p, 2)),
    path('M3 16.5C3 19 7 19.5 12 19.5S21 19 21 16.5'),
    rect(9.5, 5, 5, 3, R(1, p, 1.5)),
  ],
  waffle: (p) => [
    rect(4, 4, 16, 16, R(3, p, 8)),
    path('M9.5 4L9.5 20'),
    path('M14.5 4L14.5 20'),
    path('M4 9.5L20 9.5'),
    path('M4 14.5L20 14.5'),
  ],
  pizza: (p) => [
    path('M3.5 6.5C8.5 3 15.5 3 20.5 6.5L12 21z'),
    path('M5.3 9.5C9.5 7 14.5 7 18.7 9.5'),
    round(10, 12, 1.5, p),
    round(13.5, 15.5, 1, p),
  ],
  burger: () => [
    path('M4 9.5C4 5.5 7.5 4 12 4S20 5.5 20 9.5z'),
    path('M3.5 13L6.5 14L9 12.5L12 14L15 12.5L17.5 14L20.5 13'),
    path('M4 16.5h16V17.5C20 19 19 20 17.5 20h-11C5 20 4 19 4 17.5z'),
  ],
  hotdog: () => [
    path('M5 11.5C3 11.5 2.5 9.5 3.5 8.5S5.5 8 6.5 8h11C18.5 8 19.5 7.5 20.5 8.5S21 11.5 19 11.5'),
    path('M3 11.5h18C21 15 19 17 16 17H8C5 17 3 15 3 11.5z'),
    path('M6 9.8L8.5 9L11 10.5L13.5 9L16 10.5L18 9.8'),
  ],
  sandwich: () => [
    path('M3.5 13L12 5L20.5 13z'),
    path('M3.5 13L5.5 15L8 13.5L10.5 15L13 13.5L15.5 15L18 13.5L20.5 13'),
    path('M4.5 16.5h15v1C19.5 18.5 19 19 18 19H6C5 19 4.5 18.5 4.5 17.5z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  donut: P(3, ['spin'], swing(ALL, [12, 12], 20)),
  cookie: P(5, ['roll'], swing(ALL, [12, 12], 12)),
  muffin: P(4, ['bounce'], lift(ALL, [12, 20.5], 1)),
  pie: P(5, ['bounce'], lift(ALL, [12, 19], 1)),
  pancakes: P(4, ['wobble'], swing(ALL, [12, 19.5], 5)),
  waffle: P(5, ['pop'], pop(ALL, [12, 12], 0.08)),
  pizza: P(4, ['swing'], swing(ALL, [12, 3.88], 7)),
  burger: P(3, ['bounce'], lift(0, [12, 6.75], 1.2)),
  hotdog: P(3, ['wiggle'], swing(ALL, [12, 12.44], 7)),
  sandwich: P(3, ['bounce'], lift(ALL, [12, 19], 1)),
}
