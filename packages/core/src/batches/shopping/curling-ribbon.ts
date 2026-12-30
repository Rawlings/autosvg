// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'curling-ribbon': 'shopping',
  'surprise-box': 'shopping',
  'bouquet-wrap': 'shopping',
  'hat-gift-box': 'shopping',
  'wine-gift-box': 'shopping',
  'chocolate-box': 'shopping',
  'heart-box': 'shopping',
  hamper: 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'curling-ribbon': () => [
    path('M12 7C10.5 4.5 6.5 2.5 6 4.8S9 7.5 12 7C15 7.5 18.5 7.1 18 4.8S13.5 4.5 12 7Z'),
    path('M10.5 8.5C5.5 10.5 4.5 13 7 14S11 16.5 8 18S4.5 19.5 5 21'),
    path('M13.5 8.5C18.5 10.5 19.5 13 17 14S13 16.5 16 18S19.5 19.5 19 21'),
  ],
  'surprise-box': (p) => [
    rect(4.5, 13, 15, 8, R(1.5, p, 4)),
    path('M12 13L12 21'),
    poly(
      [
        [3, 8.5],
        [15.5, 4.5],
        [16.5, 8],
        [4, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M17.5 11L20 9.5'),
    path('M18 4.5L19.5 3'),
    path('M5 5L6.5 3.5'),
  ],
  'bouquet-wrap': (p) => [
    path('M9.5 3.5L10.7 4.7L12 3L13.3 4.7L14.5 3.5L14.5 6C14.5 7.4 13.4 8.5 12 8.5S9.5 7.4 9.5 6Z'),
    round(6, 6.5, 2, p),
    round(18, 6.5, 2, p),
    path('M4 11L12 15L20 11L14 21.5L10 21.5Z'),
    path('M12 8.5L12 15'),
  ],
  'hat-gift-box': (p) => [
    rect(3.5, 7.5, 17, 4.5, R(1.5, p, 2.25)),
    path('M5 12L5 18C5 19.6 8.1 20.5 12 20.5S19 19.6 19 18L19 12'),
    path('M12 7.5C10.5 4.5 7.5 3 7 4.7S9 7.5 12 7.5C15 7.5 17.5 6.4 17 4.7S13.5 4.5 12 7.5Z'),
    path('M12 7.5L12 20.5'),
  ],
  'wine-gift-box': (p) => [
    rect(6, 2.5, 12, 19, R(2, p, 6)),
    path('M10.5 6L13.5 6L13.5 9C15 10 15.5 11 15.5 12.5L15.5 18.5L8.5 18.5L8.5 12.5C8.5 11 9 10 10.5 9Z'),
    path('M8.5 14.5L15.5 14.5'),
  ],
  'chocolate-box': (p) => [
    rect(2.5, 4.5, 19, 15, R(2.5, p, 7.5)),
    path('M8.83 4.5L8.83 19.5'),
    path('M15.17 4.5L15.17 19.5'),
    path('M2.5 12L21.5 12'),
    path(
      'M4.25 8.25A1.4 1.4 0 1 0 7.05 8.25A1.4 1.4 0 1 0 4.25 8.25ZM10.6 8.25A1.4 1.4 0 1 0 13.4 8.25A1.4 1.4 0 1 0 10.6 8.25ZM16.95 8.25A1.4 1.4 0 1 0 19.75 8.25A1.4 1.4 0 1 0 16.95 8.25ZM4.25 15.75A1.4 1.4 0 1 0 7.05 15.75A1.4 1.4 0 1 0 4.25 15.75ZM10.6 15.75A1.4 1.4 0 1 0 13.4 15.75A1.4 1.4 0 1 0 10.6 15.75ZM16.95 15.75A1.4 1.4 0 1 0 19.75 15.75A1.4 1.4 0 1 0 16.95 15.75Z',
    ),
  ],
  'heart-box': () => [
    path(
      'M12 20C7 16.5 3 13 3 8.5C3 5.8 5 4 7.5 4C9.5 4 11 5 12 6.8C13 5 14.5 4 16.5 4C19 4 21 5.8 21 8.5C21 13 17 16.5 12 20Z',
    ),
    path('M12 11C10.8 8.8 7.2 8 7.2 11S10.8 13.2 12 11C13.2 8.8 16.8 8 16.8 11S13.2 13.2 12 11Z'),
    path('M12 11L9.8 15M12 11L14.2 15'),
  ],
  hamper: (p) => [
    poly(
      [
        [3, 12.5],
        [21, 12.5],
        [19, 21],
        [5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.5 12.5C5.5 0 18.5 0 18.5 12.5'),
    poly(
      [
        [8, 12.5],
        [8, 9],
        [9, 7.5],
        [9, 5],
        [11, 5],
        [11, 7.5],
        [12, 9],
        [12, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(15.5, 10, 2.5, p),
    path('M8 16.75L16 16.75'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'curling-ribbon': P(3, ['swing'], swing(ALL, [12, 3.79], 7)),
  'surprise-box': P(6, ['lift'], lift(2, [3.23, 8.25], 1.5)),
  'bouquet-wrap': P(5, ['swing'], swing(ALL, [12, 21.5], 7)),
  'hat-gift-box': P(4, ['lift'], lift([0, 2], [12, 3.99], 1.5)),
  'wine-gift-box': P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
  'chocolate-box': P(5, ['pop'], pop(4, [12, 12], 0.12)),
  'heart-box': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  hamper: P(5, ['swing'], swing(ALL, [12, 3.13], 6)),
}
