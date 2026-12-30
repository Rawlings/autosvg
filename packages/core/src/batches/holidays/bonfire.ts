// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bonfire: 'holidays',
  julbock: 'holidays',
  'lucia-crown': 'holidays',
  'midsummer-pole': 'holidays',
  'burning-effigy': 'holidays',
  vuvuzela: 'holidays',
  'lantern-festival-boat': 'holidays',
  'water-festival-bowl': 'holidays',
  menorah: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  bonfire: () => [
    path(
      'M12 3.5C12.5 6.5 18 8.5 17.5 12.5C17 15.5 14.5 16.5 12 16.5S7 15.5 6.5 12.5C6 10.5 7.5 8.5 8.5 7.5C9 9.5 10 10 11 10C11 7.5 10.5 5.5 12 3.5Z',
    ),
    path('M3.5 17L20.5 21'),
    path('M20.5 17L3.5 21'),
  ],
  julbock: () => [
    path('M4 11.5C8 10 13 10 15 10.5L16 6.5L19 6.5L20.5 10L18.5 10.5L17.5 15C12 16.5 7 16 4 15Z'),
    path('M16 6.5C15.5 3 11 2 10 5C9.5 7.5 12 8 13 6.5'),
    path('M5.5 15.5L4 20.5'),
    path('M8 16L8.5 20.5'),
    path('M14.52 15.63L14 20.5'),
    path('M16.84 15.17L18.5 20.5'),
    path('M8 10.5L8 16'),
    path('M13 10.24L13 15.83'),
  ],
  'lucia-crown': () => [
    path('M2.5 17C2.5 14.5 7 13 12 13S21.5 14.5 21.5 17S17 21 12 21S2.5 19.5 2.5 17Z'),
    path('M6 13.85L6 9'),
    path('M12 13L12 8'),
    path('M18 13.85L18 9'),
    path('M6 4Q7.5 5.5 7 6.5C6.5 7 5.5 7 5 6.5Q4.5 5.5 6 4Z'),
    path('M12 3.5Q13.5 5 13 6C12.5 6.5 11.5 6.5 11 6Q10.5 5 12 3.5Z'),
    path('M18 4Q19.5 5.5 19 6.5C18.5 7 17.5 7 17 6.5Q16.5 5.5 18 4Z'),
  ],
  'midsummer-pole': (p) => [
    path('M12 2.5L12 21'),
    path('M4 7L20 7'),
    round(6.5, 13, 2.5, p),
    round(17.5, 13, 2.5, p),
    path('M6.5 7L6.5 10.5'),
    path('M17.5 7L17.5 10.5'),
    path('M9 10L12 12.5L15 10M9 14L12 16.5L15.18 13.93'),
    path('M8 21L16 21'),
  ],
  'burning-effigy': (p) => [
    round(12, 4.5, 2, p),
    path('M5 4L9 9.5L15 9.5L19 4'),
    path('M9 9.5L10.5 15L8 21'),
    path('M15 9.5L13.5 15L16 21'),
    path('M10.5 15L13.5 15'),
    path('M4.5 21C2.5 19 3 16.5 4.5 14.5C5 16 7 17 6.5 19C6.3 20 5.5 20.8 4.5 21Z'),
    path('M19.5 21C21.5 19 21 16.5 19.5 14.5C19 16 17 17 17.5 19C17.7 20 18.5 20.8 19.5 21Z'),
  ],
  vuvuzela: () => [
    path('M2.5 19L13 11C16 8.5 16.5 5.5 16 3L21.5 9.5C18.5 9 16 10.5 14 12.5L4.5 21Z'),
    path('M3.5 18.2L5.7 20'),
  ],
  'lantern-festival-boat': (p) => [
    path('M3 14L21 14C20 16.5 18 18 15 18L9 18C6 18 4 16.5 3 14Z'),
    rect(8, 5, 8, 9, R(3, p, 4)),
    path('M12 5L12 2.5'),
    path('M12 8L12 11'),
    path('M3 21C5 19.5 7 19.5 9 21C11 19.5 13 19.5 15 21C17 19.5 19 19.5 21 21'),
  ],
  'water-festival-bowl': () => [
    path('M3 13L21 13C20 18 16.5 21 12 21S4 18 3 13Z'),
    path('M7.5 16.5C9 15.5 10.5 15.5 12 16.5S15 17.5 16.5 16.5'),
    path('M12 2.5Q14.5 5.5 14.5 7A2.5 2.5 0 0 1 9.5 7Q9.5 5.5 12 2.5Z'),
    path('M5 6Q6.5 7.8 6.5 8.8A1.5 1.5 0 0 1 3.5 8.8Q3.5 7.8 5 6Z'),
    path('M19 6Q20.5 7.8 20.5 8.8A1.5 1.5 0 0 1 17.5 8.8Q17.5 7.8 19 6Z'),
  ],
  menorah: () => [
    path('M3 4v3c0 5 4 8 9 8s9-3 9-8V4'),
    path('M6 4L6 7C6 10 8.5 12 12 12S18 10 18 7L18 4'),
    path('M9 4L9 7C9 9 10 9.5 12 9.5S15 9 15 7L15 4'),
    path('M12 4L12 20'),
    path('M7 20L17 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bonfire: P(3, ['flicker'], flicker(0, [11.97, 16.5])),
  julbock: P(8, ['bounce'], lift(ALL, [12.25, 20.5], 1)),
  'lucia-crown': P(7, ['flicker'], flicker([4, 5, 6], [12, 6.88])),
  'midsummer-pole': P(8, ['sway'], swing([2, 4], [6.5, 7], 8), swing([3, 5], [17.5, 7], 6)),
  'burning-effigy': P(7, ['flicker'], flicker([5, 6], [12, 21])),
  vuvuzela: P(2, ['shake'], rattle(ALL, [12, 12], 0.8)),
  'lantern-festival-boat': P(5, ['sway'], swing([0, 1, 2, 3], [12, 18], 5)),
  'water-festival-bowl': P(5, ['pop'], pop([2, 3, 4], [12, 6.4], 0.15)),
  menorah: P(5, ['pop'], pop(ALL, [12, 20], 0.07)),
}
