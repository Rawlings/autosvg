// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'reception-bell': 'home',
  'room-key': 'home',
  'luggage-cart': 'home',
  'do-not-disturb-sign': 'home',
  towel: 'home',
  bathrobe: 'home',
  slippers: 'home',
  minibar: 'home',
}

export const recipes: Record<string, Recipe> = {
  'reception-bell': (p) => [
    path('M4.5 15.5C4.5 5.5 19.5 5.5 19.5 15.5Z'),
    path('M12 8L12 5'),
    path('M9.5 5L14.5 5'),
    rect(2.5, 15.5, 19, 3.5, R(1.5, p, 1.75)),
  ],
  'room-key': (p) => [
    round(7, 7, 4, p),
    round(7, 7, 1, p),
    path('M9.83 9.83L20 20'),
    path('M14.5 14.5L17.5 11.5'),
    path('M17.5 17.5L20 15'),
  ],
  'luggage-cart': (p) => [
    path('M5 18V8c0-7 14-7 14 0v10'),
    path('M3 18L21 18'),
    round(7, 20.5, 1, p),
    round(17, 20.5, 1, p),
    rect(8, 11, 8, 7, R(1.5, p, 3.5)),
    path('M10 11V9h4v2'),
  ],
  'do-not-disturb-sign': () => [
    path(
      'M6 4.5C7 3 9 2.5 12 2.5C15.8 2.5 18 4.2 18 7L18 19.5C18 20.6 17.1 21.5 16 21.5L8 21.5C6.9 21.5 6 20.6 6 19.5L6 9.5L9 9C9.5 10.2 10.6 11 12 11C13.7 11 15 9.7 15 8S13.7 5 12 5C11.2 5 10.5 5.3 10 5.8Z',
    ),
    path(
      'M13 13.5C10.7 13.5 9 15 9 16.8S10.5 19.7 12.3 19.7C13.5 19.7 14.5 19.2 15.1 18.3C12.4 18.5 11.4 15.8 13 13.5Z',
    ),
  ],
  towel: (p) => [
    path('M2.5 5L21.5 5'),
    rect(6, 3, 12, 15.5, R(2, p, 6)),
    path('M6 12.5L18 12.5'),
    path('M6 15L18 15'),
    path('M7.5 18.5V21M10.5 18.5V21M13.5 18.5V21M16.5 18.5V21'),
  ],
  bathrobe: (p) => [
    poly(
      [
        [9, 3],
        [15, 3],
        [20, 6],
        [21.5, 15],
        [18, 15],
        [18, 21],
        [6, 21],
        [6, 15],
        [2.5, 15],
        [4, 6],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M9 3L13 13.5'),
    path('M15 3L11.5 9.5'),
    path('M6 13.5L18 13.5'),
  ],
  slippers: () => [
    path(
      'M5.75 3.09C8.52 2.7 10.06 5.01 10.47 7.98C10.96 11.44 10.25 13.56 10.74 17.03C11.06 19.31 10.04 20.66 8.25 20.91S5.11 20.14 4.79 17.86C4.31 14.4 3.04 12.56 2.55 9.09C2.13 6.12 2.97 3.48 5.75 3.09Z',
    ),
    path(
      'M18.25 3.09C21.03 3.48 21.87 6.12 21.45 9.09C20.96 12.56 19.69 14.4 19.21 17.86C18.89 20.14 17.53 21.16 15.75 20.91S12.94 19.31 13.26 17.03C13.75 13.56 13.04 11.44 13.53 7.98C13.94 5.01 15.48 2.7 18.25 3.09Z',
    ),
    path('M2.94 11.04C4.96 8.25 7.93 7.83 10.64 9.96'),
    path('M13.36 9.96C16.07 7.83 19.04 8.25 21.06 11.04'),
    path('M4.18 14.92C5.78 12.68 8.36 12.31 10.52 14.03'),
    path('M13.48 14.03C15.64 12.31 18.22 12.68 19.82 14.92'),
  ],
  minibar: (p) => [
    rect(5, 3, 14, 17, R(2, p, 7)),
    path('M8 17L8 11C8 10 9 9.5 9 8.5L9 6L10 6L10 8.5C10 9.5 11 10 11 11L11 17Z'),
    poly(
      [
        [13, 12],
        [17, 12],
        [16, 17],
        [14, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 20L7 21.5'),
    path('M17 20L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'reception-bell': P(4, ['press'], press([1, 2], [12, 6.5], 1.2)),
  'room-key': P(5, ['swing'], swing(ALL, [7, 7], 10)),
  'luggage-cart': P(6, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'do-not-disturb-sign': P(2, ['swing'], swing(ALL, [12, 6], 8)),
  towel: P(5, ['swing'], swing([1, 2, 3, 4], [12, 3], 5)),
  bathrobe: P(4, ['swing'], swing(ALL, [12, 3], 6)),
  slippers: P(6, ['lift'], lift([1, 3, 5], [17.38, 12], 1)),
  minibar: P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
