// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'kiddush-cup': 'holidays',
  'havdalah-candle': 'holidays',
  sukkah: 'holidays',
  lulav: 'holidays',
  etrog: 'holidays',
  'crescent-moon-star': 'holidays',
  fanous: 'holidays',
  'prayer-rug': 'holidays',
  'prayer-beads': 'holidays',
  'quran-stand': 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'kiddush-cup': (p) => [
    path('M5.5 3L18.5 3L18.5 7C18.5 11 15.5 13.5 12 13.5S5.5 11 5.5 7Z'),
    path('M5.5 7L18.5 7'),
    path('M12 13.5L12 19'),
    round(12, 16, 1.5, p),
    path('M7 21C7 19.5 9 19 12 19S17 19.5 17 21Z'),
  ],
  'havdalah-candle': () => [
    path('M9 21.5L9 18C9 16 15 15 15 13S9 11 9.19 9.28'),
    path('M15 21.5L15 18C15 16 9 15 9 13S15 11 14.81 9.28'),
    path('M9 21.5L15 21.5'),
    path('M12 3C15 5.5 15.5 6.5 15.5 7.5C15.5 9.5 14 10 12 10S8.5 9.5 8.5 7.5C8.5 6.5 9 5.5 12 3Z'),
  ],
  sukkah: (p) => [
    path('M4 7L4 19L20 19L20 7'),
    path('M2.5 7C4 5 6 5 7 6.5C8.5 4.5 11 4.5 12 6.5C13.5 4.5 15.5 4.5 17 6.5C18 5 20 5 21.5 7Z'),
    pline(
      [
        [9, 19],
        [9, 11],
        [15, 11],
        [15, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M2.5 19L21.5 19'),
  ],
  lulav: (p) => [
    path('M12 2.5C9.5 7 9.5 12 10.5 16L13.5 16C14.5 12 14.5 7 12 2.5Z'),
    path('M12 8L12 21.5'),
    path('M9.5 17C6 15 4 11.5 4.5 7C8 9 10 12.5 9.5 17Z'),
    path('M14.5 17C18 15 20 11.5 19.5 7C16 9 14 12.5 14.5 17Z'),
    rect(8.5, 16, 7, 3.5, R(1, p, 1.75)),
  ],
  etrog: () => [
    path('M12 5C16.5 5 19 9 19 13C19 17 15.5 20 13 20.5L12 21.5L11 20.5C8.5 20 5 17 5 13C5 9 7.5 5 12 5Z'),
    path('M12 5L12 2.8'),
    path('M12 5C13 3 16 2.5 18.5 4C17 6 14 6 12 5Z'),
    dot(9, 12),
    dot(10.5, 16),
    dot(14.5, 14),
  ],
  'crescent-moon-star': () => [
    path(
      'M14 3.5C12.8 3 11.7 3 10.5 3C5.8 3.5 2.5 7.5 2.5 12S6.3 21 11.5 21C14.5 21 17 19.5 18.5 17.5C13 18.5 8.5 14.5 8.5 10C8.5 7 10.5 4.5 14 3.5Z',
    ),
    path('M17 7L18.2 9.6L21 10L19 12L19.5 14.8L17 13.4L14.5 14.8L15 12L13 10L15.8 9.6Z'),
  ],
  fanous: (p) => [
    round(12, 4, 1.5, p),
    path('M7 9.5C7.5 7 9.5 5.5 12 5.5S16.5 7 17 9.5Z'),
    path('M7 9.5L17 9.5L19 13.5L16.5 18L7.5 18L5 13.5Z'),
    path('M7.5 18L6.5 21.5L17.5 21.5L16.5 18'),
    path('M9.5 9.5L9.5 18M14.5 9.5L14.5 18'),
  ],
  'prayer-rug': (p) => [
    rect(5, 5, 14, 14, R(1, p, 7)),
    path('M8 19L8 12C8 9.5 10 9 12 7.5C14 9 16 9.5 16 12L16 19'),
    path('M7 5L7 2.5M12 5L12 2.5M17 5L17 2.5'),
    path('M7 19L7 21.5M12 19L12 21.5M17 19L17 21.5'),
  ],
  'prayer-beads': (p) => [
    round(12, 4, 1.5, p),
    round(17, 6, 1.5, p),
    round(18.5, 11, 1.5, p),
    round(16, 15, 1.5, p),
    round(8, 15, 1.5, p),
    round(5.5, 11, 1.5, p),
    round(7, 6, 1.5, p),
    path('M12 16.5L12 18.5M10 21.5L12 18.5L14 21.5M12 18.5L12 21.5'),
  ],
  'quran-stand': () => [
    path('M12 5.5C10 3.5 6 3 3 4L3 12C6 11 10 11.5 12 13.5C14 11.5 18 11 21 12L21 4C18 3 14 3.5 12 5.5Z'),
    path('M12 5.5L12 13.5'),
    path('M5.5 13.5L17 21'),
    path('M18.5 13.5L7 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'kiddush-cup': P(5, ['bounce'], lift(ALL, [12, 21], 1)),
  'havdalah-candle': P(4, ['flicker'], flicker(3, [12, 10])),
  sukkah: P(4, ['sway'], swing(1, [12, 7], 3)),
  lulav: P(5, ['sway'], swing(ALL, [12, 21.5], 4)),
  etrog: P(6, ['bounce'], lift(ALL, [12, 21.5], 1)),
  'crescent-moon-star': P(2, ['pop'], pop(1, [17, 10.9], 0.15)),
  fanous: P(5, ['swing'], swing(ALL, [12, 2.5], 8)),
  'prayer-rug': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'prayer-beads': P(8, ['swing'], swing(ALL, [12, 2.5], 6)),
  'quran-stand': P(4, ['bounce'], lift([0, 1], [12, 13.5], 1)),
}
