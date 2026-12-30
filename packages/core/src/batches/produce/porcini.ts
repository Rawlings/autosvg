// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  porcini: 'produce',
  chanterelle: 'produce',
  'oyster-mushroom': 'produce',
  morel: 'produce',
  seaweed: 'produce',
  'aloe-leaf': 'produce',
  parsley: 'produce',
  rosemary: 'produce',
  thyme: 'produce',
}

export const recipes: Record<string, Recipe> = {
  porcini: () => [
    path('M3.5 11C3.5 6.5 7.5 3.5 12 3.5C16.5 3.5 20.5 6.5 20.5 11C20.5 12.5 17 13 12 13C7 13 3.5 12.5 3.5 11Z'),
    path('M9 13C9 15 6.5 16.5 7 18.5C7.5 20.5 9.5 21 12 21C14.5 21 16.5 20.5 17 18.5C17.5 16.5 15 15 15 13'),
  ],
  chanterelle: () => [
    path(
      'M3 6.5C4.5 4 7 6.5 9 5C11 3.5 13 3.5 15 5C17 6.5 19.5 4 21 6.5C17.5 8.5 15 12 14.5 15.5C14 18 14.5 20 14.5 20L9.5 20C9.5 20 10 18 9.5 15.5C9 12 6.5 8.5 3 6.5Z',
    ),
    path('M12 8.5L12 16'),
    path('M8.5 8.5C9.5 10 10 11.5 10.3 13'),
    path('M15.5 8.5C14.5 10 14 11.5 13.7 13'),
  ],
  'oyster-mushroom': () => [
    path('M3 9.5C4 4.5 10 2.5 15 4C19 5.5 19.5 10 16 10.5C13 11 10.5 13 10 21L6.5 21C7 15 5.5 11.5 3 9.5Z'),
    path('M10.73 16.06C11.5 12.5 16 12 19 13.5C22 15.5 20.5 18.5 17 18C14 17.5 12 18.5 10 21'),
    path('M8.2 16C8.5 12 10 9 13 7.5'),
  ],
  morel: (p) => [
    path('M12 2.5C16.5 4 19.5 9 19 12.5C18.5 15 16 15.5 12 15.5C8 15.5 5.5 15 5 12.5C4.5 9 7.5 4 12 2.5Z'),
    path('M12 2.5L12 6.89'),
    pline(
      [
        [5.5, 9],
        [9, 11],
        [12, 6.5],
        [15, 11],
        [18.5, 9],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M9 10.82L9 15.35'),
    path('M15 10.82L15 15.35'),
    path('M9.5 15.5C9.5 18 8.5 19 9 21L15 21C15.5 19 14.5 18 14.5 15.5'),
  ],
  seaweed: () => [
    path('M12 21C11 17 14 15 13 12C11.5 8.5 10.5 6 12.5 2.5'),
    path('M9.5 21C9.5 16 5 16 5 12C5 9 7.5 8.5 6 5'),
    path('M14.5 21C14.5 17.5 19 17 19 13C19 10.5 17 10 18.5 7'),
    path('M5 21L19 21'),
  ],
  'aloe-leaf': () => [
    path('M6 21C6 14 10 7 17 2.5C17.5 9 16 16 11.5 21Z'),
    path('M7.2 14.5L4.8 13.5'),
    path('M9.8 9.5L8 7.5'),
    path('M16.64 10.03L19 9.5'),
    path('M15.18 15.08L17.5 15.5'),
    path('M9 18.5C10 14 12 10 14.5 7.5'),
  ],
  parsley: () => [
    path(
      'M12 2.5C13 2.5 14 3.2 14 4C15.2 4 15.8 5.5 15 6.5C15.8 7.5 14.8 9 13.5 8.8C13 9.8 11 9.8 10.5 8.8C9.2 9 8.2 7.5 9 6.5C8.2 5.5 8.8 4 10 4C10 3.2 11 2.5 12 2.5Z',
    ),
    path(
      'M5.5 9C6.5 9 7.5 9.7 7.5 10.5C8.7 10.5 9.3 12 8.5 13C9.3 14 8.3 15.5 7 15.3C6.5 16.3 4.5 16.3 4 15.3C2.7 15.5 2.5 14 3 13C2.5 12 2.7 10.5 3.5 10.5C3.5 9.7 4.5 9 5.5 9Z',
    ),
    path(
      'M18.5 9C19.5 9 20.5 9.7 20.5 10.5C21.3 10.5 21.5 12 21 13C21.5 14 21.3 15.5 20 15.3C19.5 16.3 17.5 16.3 17 15.3C15.7 15.5 14.7 14 15.5 13C14.7 12 15.3 10.5 16.5 10.5C16.5 9.7 17.5 9 18.5 9Z',
    ),
    path('M12 9.5L12 21.5'),
    path('M12 20C9 19.5 6.5 18 5.5 16'),
    path('M12 20C15 19.5 17.5 18 18.5 16'),
  ],
  rosemary: () => [
    path('M12 21.5L12 3'),
    path('M12 9L7 4.5'),
    path('M12 9L17 4.5'),
    path('M12 14L6.5 9.5'),
    path('M12 14L17.5 9.5'),
    path('M12 19L6.5 14.5'),
    path('M12 19L17.5 14.5'),
  ],
  thyme: () => [
    path('M12 21.5L12 5.5'),
    path('M12 5.5C10.5 4.8 10.5 3 12 2.5C13.5 3 13.5 4.8 12 5.5Z'),
    path('M12 10C9 10.5 7.5 9 7.5 7C10 6.5 11.8 7.8 12 10Z'),
    path('M12 10C15 10.5 16.5 9 16.5 7C14 6.5 12.2 7.8 12 10Z'),
    path('M12 14.5C9 15 7.5 13.5 7.5 11.5C10 11 11.8 12.3 12 14.5Z'),
    path('M12 14.5C15 15 16.5 13.5 16.5 11.5C14 11 12.2 12.3 12 14.5Z'),
    path('M12 19C9 19.5 7.5 18 7.5 16C10 15.5 11.8 16.8 12 19Z'),
    path('M12 19C15 19.5 16.5 18 16.5 16C14 15.5 12.2 16.8 12 19Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  porcini: P(2, ['lift'], lift(ALL, [12, 21], 1)),
  chanterelle: P(4, ['lift'], lift(ALL, [12, 20], 1)),
  'oyster-mushroom': P(3, ['swing'], swing(ALL, [11.8, 21], 6)),
  morel: P(6, ['lift'], lift(ALL, [12, 21], 1)),
  seaweed: P(4, ['swing'], swing([0, 1, 2], [12, 21], 6)),
  'aloe-leaf': P(6, ['swing'], swing(ALL, [8.5, 21], 5)),
  parsley: P(6, ['swing'], swing(ALL, [12, 21], 5)),
  rosemary: P(7, ['swing'], swing(ALL, [12, 21.5], 5)),
  thyme: P(8, ['swing'], swing(ALL, [12, 21.5], 5)),
}
