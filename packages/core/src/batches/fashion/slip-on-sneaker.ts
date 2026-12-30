// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'slip-on-sneaker': 'fashion',
  'running-shoe': 'fashion',
  'trail-shoe': 'fashion',
  'soccer-cleat': 'fashion',
  'golf-shoe': 'fashion',
  'cycling-shoe': 'fashion',
  'climbing-shoe': 'fashion',
  'bowling-shoe': 'fashion',
  'tap-shoe': 'fashion',
  'pointe-shoe': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'slip-on-sneaker': () => [
    path('M3 7.5C5 9 8 9 9.5 6.5L14 10C17.5 11 21.5 11 21.5 15L3 15Z'),
    path('M3 15L3 16.5C3 17.5 3.5 18 4.5 18L20 18C21 18 21.5 17.5 21.5 16.5L21.5 15'),
    path('M7.94 8.03L10.5 12L13 9.2'),
  ],
  'running-shoe': () => [
    path('M3 5.5C5 8 8.5 8.5 10 6.5L13.5 10.5C16 12.5 21.5 12 21.5 15.5L8 15.5C5 15.5 4 14 3 14Z'),
    path('M3 14L3 16C3 17.5 4 18.5 5.5 18.5L17 18.5C19.5 18.5 21 17.5 21.5 15.5'),
    path('M3 10C6 10.5 8 12 9 15.5'),
    path('M12.11 8.91L10.5 10.5'),
    path('M14.07 10.89L12.5 12.5'),
  ],
  'trail-shoe': () => [
    path('M3 5C5 7.5 8.5 8 10 6L13.5 10C16 12 21 11.5 21.5 15L3 15Z'),
    path('M3 15L3 19L5.5 19L7 17L8.5 19L11 19L12.5 17L14 19L16.5 19L18 17L19.5 19C21 18 21.5 16.5 21.5 15'),
    path('M12.11 8.41L10.5 10'),
    path('M14.45 10.6L13 12'),
    path('M5 11L9 11'),
  ],
  'soccer-cleat': () => [
    path('M3 5.5C5 8 8 8.5 10 6.5L13.5 10C16 11.5 21.5 11.5 21.5 16L3 16Z'),
    path('M12 8.5L10.5 10'),
    path('M14.5 10.5L13 12'),
    path('M5 16L5 19'),
    path('M9 16L9 19'),
    path('M15 16L15 19'),
    path('M19 16L19 19'),
  ],
  'golf-shoe': (p) => [
    round(18.5, 6.5, 3, p),
    path('M3 10C5 12 8 12 9.5 10.5L12.5 13.5C15 15 21.5 14.5 21.5 18.5L3 18.5Z'),
    path('M11.5 12.5C11 15 12 17 14 18.5'),
    path('M6 18.5L6 21'),
    path('M12 18.5L12 21'),
    path('M18 18.5L18 21'),
  ],
  'cycling-shoe': (p) => [
    path('M3 6.5C5 8.5 8 8.5 10 6.5C13 9.5 21 9.5 21.5 14.5L3 14.5Z'),
    path('M8.5 14.5L12.25 7.98'),
    path('M13 14.5L15.74 9.38'),
    path('M3 14.5L3 16.5'),
    rect(12, 14.5, 5.5, 3, R(0.8, p, 1.5)),
  ],
  'climbing-shoe': () => [
    path(
      'M4 5.5C5.5 7.5 8 8 10 6.5C12 10.5 16 12.5 19 13.5C21 14.5 21.5 16.5 20.5 19C18 17 14 16 11 17.5C8.5 19 5 19 4 17C3 13.5 3.5 9.5 4 5.5Z',
    ),
    path('M3.44 11.48C8 12.5 10 14.5 11 17.5'),
    path('M11.23 8.43L8.5 11'),
    path('M13.58 10.73L11 13.5'),
  ],
  'bowling-shoe': () => [
    path('M3 7C5 9 8 9 10 7.5L13.5 10.5C17 11.5 21.5 12 21.5 16L21.5 17.5L3 17.5Z'),
    path('M3 11.5C6 11.5 8 13.5 8 17.5'),
    path('M21 14C18.5 13.5 16.5 15 16.5 17.5'),
    path('M12.43 9.58L11 11.5'),
    path('M15 11L13.5 13'),
  ],
  'tap-shoe': (p) => [
    path('M3 5.5C5 7.5 8 7.5 10 6L13.5 9C17 10 21.5 10 21.5 13.5L3 13.5Z'),
    path('M3 13.5L3 16.5L7.5 16.5L7.5 13.5'),
    rect(16, 13.5, 5.5, 2.5, R(0.5, p, 1.25)),
    path('M12 7.8L10.8 9.5'),
    path('M2.5 18.5L8 18.5'),
    path('M15.5 18.5L21 18.5'),
  ],
  'pointe-shoe': () => [
    path('M6.5 10C6 14 7 18 8.5 21.5L15.5 21.5C17 18 18 14 17.5 10C16 14 8 14 6.5 10Z'),
    path('M6.5 10C9 7 15.5 6 16 2.5'),
    path('M17.5 10C15 7 8.5 6 8 2.5'),
    path('M7.45 18.5L16.55 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'slip-on-sneaker': P(3, ['lift'], lift(ALL, [12.25, 18], 1)),
  'running-shoe': P(5, ['lift'], lift(ALL, [12.25, 18.5], 1)),
  'trail-shoe': P(5, ['lift'], lift(ALL, [12.25, 19], 1)),
  'soccer-cleat': P(7, ['rattle'], rattle(ALL, [12.25, 19], 0.8)),
  'golf-shoe': P(6, ['lift'], lift([1, 2, 3, 4, 5], [12.25, 21], 1), pop(0, [18.5, 6.5], 0.15)),
  'cycling-shoe': P(5, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  'climbing-shoe': P(4, ['lift'], lift(ALL, [12.21, 19], 1)),
  'bowling-shoe': P(5, ['lift'], lift(ALL, [12.25, 17.5], 1)),
  'tap-shoe': P(6, ['press'], press([0, 1, 2, 3], [12.25, 16.5], 0.8)),
  'pointe-shoe': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
}
