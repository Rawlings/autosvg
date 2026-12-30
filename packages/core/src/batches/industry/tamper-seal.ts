// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tamper-seal': 'industry',
  'void-fill-paper': 'industry',
  'tube-mailer': 'industry',
  keg: 'industry',
  'bag-in-box': 'industry',
  'foil-tray': 'industry',
  'coffee-pod': 'industry',
  'capsule-blister': 'industry',
  'filling-machine': 'industry',
  'capping-machine': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'tamper-seal': () => [
    path('M10 3.5C6 4.5 3 8 3 12S6 19.5 10 20.5L11.5 17L9 14L12 10.5L9.5 7Z'),
    path('M14 3.5C18 4.5 21 8 21 12S18 19.5 14 20.5L15.5 17L13 14L16 10.5L13.5 7Z'),
  ],
  'void-fill-paper': (p) => [
    rect(4, 12.5, 16, 8.5, R(1.5, p, 4.25)),
    poly(
      [
        [5.5, 12.5],
        [3.5, 7.5],
        [8, 8],
        [9.5, 3],
        [13, 6.5],
        [17, 4],
        [17, 8.5],
        [20.5, 9],
        [18.5, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 12.5L11.5 9'),
    path('M14.5 12.5L13.5 9.5'),
    path('M10 16.5L14 16.5'),
  ],
  'tube-mailer': (p) => [
    rect(7, 8, 10, 13.5, R(2, p, 5)),
    rect(6, 2.5, 12, 3, R(1, p, 1.5)),
    rect(9.5, 11, 5, 4.5, R(0.8, p, 2.25)),
    path('M7 18.5L17 18.5'),
  ],
  keg: (p) => [
    rect(6.5, 2.5, 11, 3, R(1, p, 1.5)),
    path('M6 5.5C4 9 4 15 6 18.5L18 18.5C20 15 20 9 18 5.5Z'),
    rect(6.5, 18.5, 11, 3, R(1, p, 1.5)),
    path('M4.77 9L19.23 9'),
    path('M4.77 15L19.23 15'),
  ],
  'bag-in-box': (p) => [
    rect(4, 3, 13, 18.5, R(2, p, 6.5)),
    path('M8 6.5L13 6.5'),
    pline(
      [
        [17, 16.5],
        [20.5, 16.5],
        [20.5, 20],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M19 14L19 16.5'),
    round(10.5, 13.5, 2.5, p),
  ],
  'foil-tray': (p) => [
    rect(2.5, 6.5, 19, 3, R(1, p, 1.5)),
    poly(
      [
        [4.5, 9.5],
        [19.5, 9.5],
        [17, 17.5],
        [7, 17.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 12L9.5 15'),
    path('M12 12L12 15'),
    path('M15 12L14.5 15'),
  ],
  'coffee-pod': (p) => [
    path('M5.5 17L7.5 6.5C8 2.5 16 2.5 16.5 6.5L18.5 17Z'),
    rect(3, 17, 18, 3.5, R(1.5, p, 1.75)),
    path('M12 8C9 9.5 9 12.5 12 14C15 12.5 15 9.5 12 8Z'),
    path('M12 8L12 14'),
  ],
  'capsule-blister': (p) => [
    rect(3.5, 2.5, 17, 19, R(2.5, p, 8.5)),
    rect(7, 5.5, 3.5, 5.5, R(1.7, p, 1.75)),
    rect(13.5, 5.5, 3.5, 5.5, R(1.7, p, 1.75)),
    rect(7, 13, 3.5, 5.5, R(1.7, p, 1.75)),
    rect(13.5, 13, 3.5, 5.5, R(1.7, p, 1.75)),
  ],
  'filling-machine': (p) => [
    poly(
      [
        [4.5, 2.5],
        [16.5, 2.5],
        [12.5, 7],
        [8.5, 7],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10.5 7L10.5 9'),
    path(
      'M9 11L9 12.5C7.5 13.5 7 14.5 7 15.5L7 17.5C7 18.5 7.5 19 8.5 19L12.5 19C13.5 19 14 18.5 14 17.5L14 15.5C14 14.5 13.5 13.5 12 12.5L12 11',
    ),
    pline(
      [
        [16.5, 4],
        [21, 4],
        [21, 21.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M3.5 21.5L21 21.5'),
  ],
  'capping-machine': (p) => [
    rect(5.5, 4.5, 10, 4, R(1.5, p, 2)),
    rect(8, 10.5, 5, 2.5, R(0.8, p, 1.25)),
    path('M9 13L9 14.5C7.5 15.5 7 16 7 17L7 19L14 19L14 17C14 16 13.5 15.5 12 14.5L12 13'),
    pline(
      [
        [10.5, 4.5],
        [10.5, 2.5],
        [21, 2.5],
        [21, 21.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3.5 21.5L21 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tamper-seal': P(2, ['break'], rattle(1, [17, 12], 1.2)),
  'void-fill-paper': P(5, ['stuff'], press([1, 2, 3], [11.98, 12.5], 1.2)),
  'tube-mailer': P(4, ['uncap'], lift(1, [12, 4], 1)),
  keg: P(5, ['roll'], swing(ALL, [12, 21.5], 6)),
  'bag-in-box': P(5, ['pour'], press([2, 3], [18.75, 14], 1)),
  'foil-tray': P(5, ['steam'], rattle(ALL, [12, 12], 0.9)),
  'coffee-pod': P(4, ['brew'], press([0, 2, 3], [12, 17], 1)),
  'capsule-blister': P(5, ['pop'], pop(1, [8.75, 8.25], 0.15)),
  'filling-machine': P(5, ['fill'], press([0, 1], [10.5, 2.5], 1.2)),
  'capping-machine': P(5, ['screw'], press([0, 1], [10.5, 4.5], 1)),
}
