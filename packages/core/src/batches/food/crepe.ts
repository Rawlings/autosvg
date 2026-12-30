// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  crepe: 'food',
  macaron: 'food',
  eclair: 'food',
  'creme-brulee': 'food',
  souffle: 'food',
  quiche: 'food',
}

export const recipes: Record<string, Recipe> = {
  crepe: () => [
    path('M12 21.5L3 9Q4 5 7.5 5.5Q9 2.5 12 3.5Q15 2.5 16.5 5.5Q20 5 21 9Z'),
    path('M7 9.5C9 7.5 10 11.5 12 9.5S15 11.5 17 9.5'),
    path('M9.5 14C11 12.5 13 15.5 14.5 14'),
  ],
  macaron: () => [
    path('M3.5 9.5C3.5 6 7.3 4 12 4S20.5 6 20.5 9.5C20.5 10.3 19.8 11 19 11L5 11C4.2 11 3.5 10.3 3.5 9.5Z'),
    path('M3.5 14.5C3.5 13.7 4.2 13 5 13L19 13C19.8 13 20.5 13.7 20.5 14.5C20.5 18 16.7 20 12 20S3.5 18 3.5 14.5Z'),
    path('M5 11C6 12.8 7.3 12.8 8.5 11.5S10.8 10.5 12 12S14.3 13 15.5 11.5S18 11 19 13'),
  ],
  eclair: (p) => [
    poly(
      [
        [2.5, 14.99],
        [18.06, 4.09],
        [22.08, 9.83],
        [6.51, 20.73],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    path('M6 14.5C7.5 15 7 12 9 12S10.5 13 12 12S12 9.5 14 9S15.5 10 17 9S17.5 7 18.83 5.87'),
  ],
  'creme-brulee': () => [
    path('M2.5 14L21.5 14L20 19C19.6 20.2 18.8 21 17.5 21L6.5 21C5.2 21 4.4 20.2 4 19Z'),
    path('M6 14C7 12.5 9.5 12 12 12S17 12.5 18 14'),
    path('M12 9.5C8 9.5 9 5.5 12.5 3.5C12.5 5.5 15 6 15 7.5S13.7 9.5 12 9.5Z'),
    path('M7 17.5L17 17.5'),
  ],
  souffle: () => [
    path('M5.5 13L18.5 13L18.5 19C18.5 20.1 17.6 21 16.5 21L7.5 21C6.4 21 5.5 20.1 5.5 19Z'),
    path('M6.5 13C3 12 3.5 4 12 4S21 12 17.5 13'),
    path('M8 9C9.5 7.5 11 9.5 12 8S14.5 7 16 8'),
    path('M9 16L9 18'),
    path('M12 16L12 18'),
    path('M15 16L15 18'),
  ],
  quiche: () => [
    path('M2.5 10L21.5 10L19 17.5C18.8 18.1 18.2 18.5 17.5 18.5L6.5 18.5C5.8 18.5 5.2 18.1 5 17.5Z'),
    path('M4 10C4 7 7.6 5.5 12 5.5S20 7 20 10'),
    path('M7 12.5L8 16'),
    path('M12 12.5L12 16'),
    path('M17 12.5L16 16'),
    path('M8 8.2C8.3 7.2 9.7 7.2 10 8.2M13.5 8.7C14 7.7 15.5 8 15.5 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  crepe: P(3, ['pop'], pop(ALL, [12, 12.38], 0.1)),
  macaron: P(3, ['press'], press(0, [12, 4], 1)),
  eclair: P(2, ['bounce'], lift(ALL, [12.29, 19.36], 1)),
  'creme-brulee': P(4, ['flicker'], flicker(2, [12.2, 9.5])),
  souffle: P(6, ['pop'], pop([1, 2], [12, 13], 0.1)),
  quiche: P(6, ['pop'], pop([1, 5], [12, 10], 0.12)),
}
