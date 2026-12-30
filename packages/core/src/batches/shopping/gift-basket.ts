// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gift-basket': 'shopping',
  'six-pack': 'shopping',
  'bottle-crate': 'shopping',
  'egg-tray': 'shopping',
  'deposit-machine': 'shopping',
  'shelf-ladder': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'gift-basket': (p) => [
    poly(
      [
        [3, 12],
        [21, 12],
        [18.5, 21],
        [5.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M6 16.5L18 16.5'),
    round(8.5, 9.5, 2.5, p),
    path('M13 12L13 8C13 7 14 6.5 14 5.5L16.5 5.5C16.5 6.5 17.5 7 17.5 8L17.5 12'),
    path('M12 5C11 2.5 8 2 8 4S10.5 5.5 12 5C13.5 5.5 16 6 16 4S13 2.5 12 5Z'),
  ],
  'six-pack': (p) => [
    rect(3.5, 12, 17, 9, R(1.5, p, 4.5)),
    path('M5.5 12L5.5 8C5.5 7 6.5 6.5 6.5 5.5L6.5 3.5L8.5 3.5L8.5 5.5C8.5 6.5 9.5 7 9.5 8L9.5 12'),
    path('M14.5 12L14.5 8C14.5 7 15.5 6.5 15.5 5.5L15.5 3.5L17.5 3.5L17.5 5.5C17.5 6.5 18.5 7 18.5 8L18.5 12'),
    path('M9.5 12L9.5 8C9.5 4.7 14.5 4.7 14.5 8L14.5 12'),
    round(8, 16.5, 1.5, p),
    round(16, 16.5, 1.5, p),
  ],
  'bottle-crate': (p) => [
    poly(
      [
        [3, 10.5],
        [21, 10.5],
        [20, 20.5],
        [4, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9 14.5L15 14.5'),
    path('M5.5 10.5L5.5 8C5.5 7.2 6.3 7 6.3 6L6.3 4L7.7 4L7.7 6C7.7 7 8.5 7.2 8.5 8L8.5 10.5'),
    path('M10.5 10.5L10.5 8C10.5 7.2 11.3 7 11.3 6L11.3 4L12.7 4L12.7 6C12.7 7 13.5 7.2 13.5 8L13.5 10.5'),
    path('M15.5 10.5L15.5 8C15.5 7.2 16.3 7 16.3 6L16.3 4L17.7 4L17.7 6C17.7 7 18.5 7.2 18.5 8L18.5 10.5'),
  ],
  'egg-tray': () => [
    path('M3.5 13C3.5 9.5 4.5 6 7.2 6S10.9 9.5 10.9 13'),
    path('M13.1 13C13.1 9.5 14.1 6 16.8 6S20.5 9.5 20.5 13'),
    path(
      'M2.5 13L21.5 13C21 17 20 18.5 18 18.5C16.2 18.5 15.5 17.5 15 16L9 16C8.5 17.5 7.8 18.5 6 18.5C4 18.5 3 17 2.5 13Z',
    ),
  ],
  'deposit-machine': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    round(12, 10, 5.5, p),
    path('M10.5 13L10.5 9.5L11.3 8L11.3 6.5L12.7 6.5L12.7 8L13.5 9.5L13.5 13Z'),
    path('M9 18.5L15 18.5'),
  ],
  'shelf-ladder': (p) => [
    rect(2.5, 3, 10, 18, R(1, p, 5)),
    path('M2.5 9L12.5 9'),
    path('M2.5 15L12.5 15'),
    path('M17 21.5L13 2.5'),
    path('M21.5 21.5L17.5 2.5'),
    path('M14.2 8L18.7 8'),
    path('M15.2 13L19.7 13'),
    path('M16.3 18L20.8 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gift-basket': P(5, ['settle'], press(ALL, [12, 21], 1)),
  'six-pack': P(6, ['lift'], lift(ALL, [12, 12.25], 1)),
  'bottle-crate': P(5, ['rattle'], rattle([2, 3, 4], [12, 10.5], 1)),
  'egg-tray': P(3, ['wobble'], rattle([0, 1], [12, 13], 1)),
  'deposit-machine': P(4, ['drop'], press(2, [12, 9.75], 1.2)),
  'shelf-ladder': P(8, ['roll'], lift([3, 4, 5, 6, 7], [17.25, 12], 1)),
}
