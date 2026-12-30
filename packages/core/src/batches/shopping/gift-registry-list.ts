// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gift-registry-list': 'shopping',
  'greeting-card': 'shopping',
  'pop-up-card': 'shopping',
  'money-envelope': 'shopping',
  'favor-box': 'shopping',
  'cellophane-bag': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'gift-registry-list': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    rect(8, 8.5, 8, 5, R(1, p, 2.5)),
    path('M12 8.5C11 6.5 8 5.5 8 7.3S10.5 8.5 12 8.5C13.5 8.5 16 9.1 16 7.3S13 6.5 12 8.5Z'),
    path('M12 8.5L12 13.5'),
    path('M8 17.5L16 17.5'),
  ],
  'greeting-card': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 3L8 21'),
    path('M14 10C13.2 8.8 11 9 11 10.7C11 12.1 12.8 13.2 14 14C15.2 13.2 17 12.1 17 10.7C17 9 14.8 8.8 14 10Z'),
    path('M11.5 17L16.5 17'),
  ],
  'pop-up-card': () => [
    path('M3 15l9-3 9 3-9 6z'),
    path('M3 15V6l9-3v9'),
    path('M12 3l9 3v9'),
    path('M12 16.5L12 11'),
    path(
      'M12 11C10 10 8.5 8.8 8.5 7.2C8.5 6.2 9.2 5.5 10.2 5.5C11 5.5 11.7 6 12 6.7C12.3 6 13 5.5 13.8 5.5C14.8 5.5 15.5 6.2 15.5 7.2C15.5 8.8 14 10 12 11Z',
    ),
  ],
  'money-envelope': (p) => [
    rect(2.5, 10.5, 19, 10.5, R(2, p, 5.25)),
    pline(
      [
        [5, 10.5],
        [5, 3],
        [19, 3],
        [19, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(12, 7, 2, p),
    pline(
      [
        [2.5, 12],
        [12, 17],
        [21.5, 12],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'favor-box': (p) => [
    poly(
      [
        [5, 11.5],
        [19, 11.5],
        [19, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [5, 11.5],
        [8.5, 7.5],
        [15.5, 7.5],
        [19, 11.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 7.5C7.5 6 8 3 10 3S12 5 12 7.5C12 5 12 3 14 3S16.5 6 15 7.5'),
    path('M12 11.5L12 21'),
  ],
  'cellophane-bag': (p) => [
    path('M8.5 8.5C7 10 5 13.5 5 17C5 19.5 6.5 21 9 21L15 21C17.5 21 19 19.5 19 17C19 13.5 17 10 15.5 8.5Z'),
    poly(
      [
        [8.5, 8.5],
        [7, 3.5],
        [10, 4.5],
        [12, 2.5],
        [14, 4.5],
        [17, 3.5],
        [15.5, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(10, 17, 1.5, p),
    round(14.5, 17, 1.5, p),
    round(12, 13, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gift-registry-list': P(5, ['lift'], lift([1, 2, 3], [12, 6.36], 1)),
  'greeting-card': P(4, ['swing'], swing(ALL, [4, 12], 5)),
  'pop-up-card': P(5, ['lift'], lift([3, 4], [12, 5.5], 1.5)),
  'money-envelope': P(4, ['lift'], lift([1, 2], [12, 3], 1.5)),
  'favor-box': P(4, ['lift'], lift(2, [12, 3], 1)),
  'cellophane-bag': P(5, ['swing'], swing(ALL, [12, 2.71], 6)),
}
