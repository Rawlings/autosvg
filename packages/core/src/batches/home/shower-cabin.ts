// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shower-cabin': 'home',
  'soap-dispenser': 'home',
  'shower-cap': 'home',
  'amenity-kit': 'home',
  'sewing-kit': 'home',
  'shoe-shine-kit': 'home',
  wastebasket: 'home',
  'do-not-clean-tag': 'home',
}

export const recipes: Record<string, Recipe> = {
  'shower-cabin': (p) => [
    rect(3.5, 2.5, 17, 19, R(2, p, 8.5)),
    path('M3.5 6L9 6C11 6 12 7 12 9'),
    path('M8.5 12C8.5 8 15.5 8 15.5 12Z'),
    path('M9.5 14.5L9 16.5'),
    path('M12 14.5L12 17.5'),
    path('M14.5 14.5L15 16.5'),
  ],
  'soap-dispenser': (p) => [
    rect(6, 9.5, 12, 11, R(3, p, 5.5)),
    path('M12 9.5L12 4L15 4C16.5 4 17.5 5 17.5 6.5'),
    rect(9.5, 7, 5, 2.5, R(0.8, p, 1.25)),
    path('M12 12C10.8 13.5 10 14.5 10 15.5A2 2 0 0 0 14 15.5C14 14.5 13.2 13.5 12 12Z'),
  ],
  'shower-cap': (p) => [
    path('M4 15.5C1 9.5 6 4.5 12 4.5S23 9.5 20 15.5Z'),
    rect(3.5, 15.5, 17, 3.5, R(1.75, p, 1.75)),
    path('M9 8.5C7.5 10 7 11.5 7 13'),
    path('M15 8.5C16.5 10 17 11.5 17 13'),
  ],
  'amenity-kit': (p) => [
    rect(3, 10.5, 18, 10, R(3, p, 5)),
    path('M3 14L21 14'),
    path('M6 10.5L6 6.5C6 5.9 6.4 5.5 7 5.5L9.5 5.5C10.1 5.5 10.5 5.9 10.5 6.5L10.5 10.5'),
    path('M8.2 3L8.2 5.5'),
    poly(
      [
        [13.5, 10.5],
        [13, 4],
        [18, 4],
        [17.5, 10.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'sewing-kit': (p) => [
    rect(3, 3.5, 11, 3, R(1, p, 1.5)),
    rect(3, 17.5, 11, 3, R(1, p, 1.5)),
    rect(5, 6.5, 7, 11, 0),
    path('M5 11.5L12 9.5'),
    path('M5 14.5L12 12.5'),
    path('M20 3.5L20 20.5'),
    path('M20 5C17 7 16 11 17.5 14S17.5 19.5 15 20'),
  ],
  'shoe-shine-kit': () => [
    path('M5.5 3L18.5 3C20 3 21 4 21 5.5S20 8 18.5 8L5.5 8C4 8 3 7 3 5.5S4 3 5.5 3Z'),
    path('M6.5 8L6.5 10.5'),
    path('M10 8L10 10.5'),
    path('M14 8L14 10.5'),
    path('M17.5 8L17.5 10.5'),
    path('M3.5 13.5L8.5 13.5C9.5 15.5 11.5 16 14 16.5C18 17.3 20.5 18 20.5 21L3.5 21Z'),
  ],
  wastebasket: (p) => [
    path('M3.5 7.5L20.5 7.5'),
    poly(
      [
        [5, 7.5],
        [19, 7.5],
        [17, 21],
        [7, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 11L10 17.5'),
    path('M14.5 11L14 17.5'),
    path('M10 7.5C8.5 5 10 2.5 12.5 3S15.5 6 14 7.5'),
  ],
  'do-not-clean-tag': () => [
    path(
      'M9.5 2.5L8 2.5C6.9 2.5 6 3.4 6 4.5L6 19.5C6 20.6 6.9 21.5 8 21.5L16 21.5C17.1 21.5 18 20.6 18 19.5L18 4.5C18 3.4 17.1 2.5 16 2.5L14.5 2.5',
    ),
    path('M9.5 2.5L9.5 5.2C8.5 5.7 8 6.7 8 8C8 10.2 9.8 12 12 12S16 10.2 16 8C16 6.7 15.5 5.7 14.5 5.2L14.5 2.5'),
    path('M9.5 14.5L14.5 18.5'),
    path('M14.5 14.5L9.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shower-cabin': P(6, ['lift'], lift([3, 4, 5], [12, 16], 1)),
  'soap-dispenser': P(4, ['press'], press([1, 2], [13.5, 9.5], 0.8)),
  'shower-cap': P(4, ['pop'], pop(ALL, [12, 19], 0.1)),
  'amenity-kit': P(5, ['lift'], lift([2, 3, 4], [11.97, 10.5], 1)),
  'sewing-kit': P(7, ['swing'], swing([5, 6], [20, 12], 6)),
  'shoe-shine-kit': P(6, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 6.75], 1)),
  wastebasket: P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'do-not-clean-tag': P(4, ['swing'], swing(ALL, [12, 7], 8)),
}
