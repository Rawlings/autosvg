// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tourist-information': 'places',
  'currency-exchange': 'places',
  'luggage-locker': 'places',
  'hotel-bell-cart': 'places',
  'concierge-bell': 'places',
  'hostel-bunk': 'places',
  guesthouse: 'places',
  'resort-bungalow': 'places',
  'left-luggage': 'places',
}

export const recipes: Record<string, Recipe> = {
  'tourist-information': (p) => [round(12, 12, 9.5, p), path('M10 10.5L12 10.5L12 16.5M10 16.5L14 16.5'), dot(12, 7.5)],
  'currency-exchange': (p) => [
    round(7.5, 7.5, 5, p),
    round(16.5, 16.5, 5, p),
    path('M8.8 5.8C8.3 5 6.5 5 6.2 6.2S7 7.3 7.7 7.5S9.3 8 9 9S7 9.8 6.2 9'),
    path('M18.5 14.8A2.5 2.5 0 1 0 18.5 18.3M14 16.5L17 16.5'),
    path('M15 3.5L17 3.5A3.5 3.5 0 0 1 20.5 7L20.5 8.07M19 6.5L20.5 8.3L21.5 6.5'),
    path('M9 20.5L7 20.5A3.5 3.5 0 0 1 3.5 17L3.5 15.95M2.5 17.5L3.5 15.8L5 17.5'),
  ],
  'luggage-locker': (p) => [
    rect(3.5, 2.5, 17, 19, R(2, p, 8.5)),
    rect(7, 11, 10, 7, R(1, p, 3.5)),
    path('M10 11L10 9.5A1 1 0 0 1 11 8.5L13 8.5A1 1 0 0 1 14 9.5L14 11'),
    path('M9.5 5.5L14.5 5.5'),
  ],
  'hotel-bell-cart': (p) => [
    path('M6 17.5L6 9A6 6 0 0 1 18 9L18 17.5'),
    path('M3 17.5L21 17.5'),
    round(6.5, 20, 1.5, p),
    round(17.5, 20, 1.5, p),
    rect(8.5, 11.5, 7, 6, R(1, p, 3)),
  ],
  'concierge-bell': (p) => [
    path('M4 15.5A8 8 0 0 1 20 15.5Z'),
    path('M12 7.5L12 4'),
    path('M9.5 4L14.5 4'),
    rect(2.5, 17.5, 19, 2.5, R(1, p, 1.25)),
  ],
  'hostel-bunk': () => [
    path('M3 3L3 21.5'),
    path('M21 3L21 21.5'),
    path('M3 10L21 10'),
    path('M3 18L21 18'),
    path('M5.5 10L5.5 8A1.5 1.5 0 0 1 7 6.5L10 6.5A1.5 1.5 0 0 1 11.5 8L11.5 10'),
    path('M5.5 18L5.5 16A1.5 1.5 0 0 1 7 14.5L10 14.5A1.5 1.5 0 0 1 11.5 16L11.5 18'),
  ],
  guesthouse: (p) => [
    poly(
      [
        [3, 10.5],
        [12, 3],
        [21, 10.5],
        [21, 21],
        [3, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 11.5L7 18'),
    path('M7 15.5L17 15.5L17 18'),
    path('M10 15.5L10 14A1 1 0 0 1 11 13L16 13A1 1 0 0 1 17 14L17 15.5'),
  ],
  'resort-bungalow': (p) => [
    pline(
      [
        [2.5, 14.5],
        [8, 8.5],
        [13.5, 14.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M5 12.17L5 21M11 12.5L11 21'),
    path('M17.5 21C18 15 18 11 16.5 7'),
    path('M16.5 7C14.5 4.5 12 4.5 11 6M16.5 7C16.5 4 19 3 21 3.5M16.5 7C19 6 21 7.5 21.5 10'),
    path('M2.5 21L21.5 21'),
  ],
  'left-luggage': (p) => [
    path('M11 17.5L5 17.5A2 2 0 0 1 3 15.5L3 9A2 2 0 0 1 5 7L16 7A2 2 0 0 1 18 9L18 10.5'),
    path('M7.5 7L7.5 4.5A1 1 0 0 1 8.5 3.5L12.5 3.5A1 1 0 0 1 13.5 4.5L13.5 7'),
    round(17.5, 17, 4, p),
    path('M17.5 15L17.5 17L19.5 17'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tourist-information': P(3, ['pop'], pop([1, 2], [12, 11.75], 0.12)),
  'currency-exchange': P(6, ['exchange'], pop([0, 2], [7.5, 7.5], 0.08), pop([1, 3], [16.5, 16.5], 0.08)),
  'luggage-locker': P(4, ['bob'], lift([1, 2], [12, 18], 1)),
  'hotel-bell-cart': P(5, ['roll'], rattle(ALL, [12, 12.25], 0.8)),
  'concierge-bell': P(4, ['ding'], press([1, 2], [12, 5.75], 1), pop(0, [12, 15.5], 0.06)),
  'hostel-bunk': P(6, ['breathe'], pop([4, 5], [8.5, 18], 0.1)),
  guesthouse: P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'resort-bungalow': P(5, ['sway'], swing(3, [16.5, 7], 8)),
  'left-luggage': P(4, ['tick'], swing(3, [17.5, 17], 30)),
}
