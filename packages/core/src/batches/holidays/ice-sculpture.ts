// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ice-sculpture': 'holidays',
  'north-pole-sign': 'holidays',
  'snowy-pine': 'holidays',
  'krampus-mask': 'holidays',
  'jack-o-lantern': 'holidays',
  'witch-hat': 'holidays',
  broomstick: 'holidays',
  cauldron: 'holidays',
  tombstone: 'holidays',
  'spider-web': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'ice-sculpture': (p) => [
    path(
      'M9.5 17C5.5 15.5 4 12.5 4.5 9.5C6.5 11.8 9 12.2 11.5 12.2C13.5 12.2 14.5 11.2 14 9.8C13 8 12.5 6 14 4.5C16 3 19 4 18.5 6.5L21 8L17 7.5C16 9 18.5 10.8 18.5 13.2C18.5 15 17 16.5 15 17Z',
    ),
    poly(
      [
        [7, 17],
        [17, 17],
        [19, 21],
        [5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.51 12.09L12 17L15.5 13.2'),
    path('M6 3.5Q6.5 5.5 8.5 6Q6.5 6.5 6 8.5Q5.5 6.5 3.5 6Q5.5 5.5 6 3.5Z'),
  ],
  'north-pole-sign': (p) => [
    round(7, 5, 2, p),
    path('M7 7L7 21'),
    poly(
      [
        [7, 9],
        [17, 9],
        [20, 12],
        [17, 15],
        [7, 15],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M4 21L11 21'),
  ],
  'snowy-pine': () => [
    path('M12 3L17 10H15L20 17H4L9 10H7z'),
    path('M12 17L12 21'),
    path('M9 10C10 11.5 11 11.5 12 10C13 11.5 14 11.5 15 10'),
    dot(3.5, 6),
    dot(20.5, 6),
  ],
  'krampus-mask': () => [
    path('M7 8C8.5 6.5 15.5 6.5 17 8C18 11 17.5 15 15 17.5C13.5 19 10.5 19 9 17.5C6.5 15 6 11 7 8Z'),
    path('M8 7.5C4 7.5 2.5 5 4 2.5C5 5 7 5 10.02 6.99'),
    path('M16 7.5C20 7.5 21.5 5 20 2.5C19 5 17 5 13.98 6.99'),
    path('M8.5 11L10.5 12'),
    path('M15.5 11L13.5 12'),
    path('M10.5 15.5L13.5 15.5L13.5 19.5A1.5 1.5 0 0 1 10.5 19.5Z'),
  ],
  'jack-o-lantern': () => [
    path('M12 7C10 5.5 3 6 3 13.5C3 21 10 21.5 12 20C14 21.5 21 21 21 13.5C21 6 14 5.5 12 7Z'),
    path('M12 7C12 5 13 3.5 15 3'),
    path('M7 12.5L8.5 10L10 12.5Z'),
    path('M14 12.5L15.5 10L17 12.5Z'),
    path('M7 15.5L9.5 17.5L12 15.5L14.5 17.5L17 15.5'),
  ],
  'witch-hat': () => [
    path('M6 17L11 5C12 3 15 3 19 6C16 6 15 7 15.5 9L18 17'),
    path('M6 17C4 17.5 3 18 3 18.5C3 19.8 7 21 12 21S21 19.8 21 18.5C21 18 20 17.5 18 17C15 18 9 18 6 17Z'),
    path('M7.5 13.5C10.5 14.5 13.5 14.5 16.87 13.5'),
  ],
  broomstick: (p) => [
    path('M20.92 3.08L14.91 9.09'),
    poly(
      [
        [13.15, 7.32],
        [16.68, 10.85],
        [14.56, 12.97],
        [11.03, 9.44],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M11.49 9.75C8.55 9.79 5.72 10.5 3.25 12.97L5.9 14.21L6.43 17.57L9.79 18.1L11.03 20.75C13.5 18.28 14.21 15.45 14.25 12.51',
    ),
    path('M10.67 13.33L6.43 17.57'),
  ],
  cauldron: (p) => [
    path('M4 9L20 9'),
    path('M6 9C4.5 10.5 4 12 4 14C4 18 7.5 20 12 20S20 18 20 14C20 12 19.5 10.5 18 9'),
    path('M7 19L6 21'),
    path('M17 19L18 21'),
    round(10, 5, 1.5, p),
    round(15, 4, 1, p),
  ],
  tombstone: () => [path('M6 21V9a6 6 0 0 1 12 0v12'), path('M3 21L21 21'), path('M12 7L12 13'), path('M9.5 9L14.5 9')],
  'spider-web': () => [
    path('M12 2.5L12 21.5'),
    path('M3.8 7.25L20.2 16.75'),
    path('M3.8 16.75L20.2 7.25'),
    path('M12 4Q14 8 18.9 8Q16.5 12 18.9 16Q14 16 12 20Q10 16 5.1 16Q7.5 12 5.1 8Q10 8 12 4Z'),
    path('M12 8.5Q13 10.5 15 10.25Q14 12 15 13.75Q13 13.5 12 15.5Q11 13.5 9 13.75Q10 12 9 10.25Q11 10.5 12 8.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ice-sculpture': P(4, ['pop'], pop(ALL, [12.25, 21], 0.06)),
  'north-pole-sign': P(4, ['rattle'], swing(2, [7, 12], 5)),
  'snowy-pine': P(5, ['sway'], swing([0, 2], [12, 17], 4)),
  'krampus-mask': P(6, ['shake'], rattle(ALL, [12, 11.75], 0.8)),
  'jack-o-lantern': P(5, ['flicker'], pop(ALL, [12, 20.68], 0.06)),
  'witch-hat': P(3, ['bounce'], lift(ALL, [12, 21], 1)),
  broomstick: P(4, ['sweep'], swing(ALL, [20.92, 3.08], 6)),
  cauldron: P(6, ['boil'], lift([4, 5], [12.25, 4.75], 1)),
  tombstone: P(4, ['press'], press([0, 2, 3], [12, 21], 1)),
  'spider-web': P(5, ['sway'], swing(ALL, [12, 2.5], 3)),
}
