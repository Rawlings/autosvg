// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'parafilm-roll': 'science',
  'cryo-glove': 'science',
  'autoclave-tape': 'science',
  'balance-weights': 'science',
  'forceps-set': 'science',
  'slide-scanner': 'science',
}

export const recipes: Record<string, Recipe> = {
  'parafilm-roll': (p) => [
    round(10, 9.5, 6.5, p),
    round(10, 9.5, 2, p),
    path('M10 16L21 16'),
    path('M16.5 9.5L16.5 11C16.5 14 18 15.5 21 16L21 21.5L10 21.5L10 16'),
  ],
  'cryo-glove': (p) => [
    path('M9.5 16.5L9.5 14.5L6 11.5C4.5 10 6.5 8 8 9.5L9.5 11L9.5 7A4.5 4.5 0 0 1 18.5 7L18.5 16.5Z'),
    rect(9, 16.5, 10, 5, R(1, p, 2.5)),
    path('M14 7.5L14 13.5M11.4 9L16.6 12M16.6 9L11.4 12'),
  ],
  'autoclave-tape': (p) => [
    round(9.5, 9.5, 7, p),
    round(9.5, 9.5, 2.5, p),
    path('M9.5 16.5H21.5V21.5H9.5z'),
    path('M13 21.5L15.5 16.5'),
    path('M17 21.5L19.5 16.5'),
  ],
  'balance-weights': (p) => [
    path('M6 8.5L6 7L5 6L5 4L11 4L11 6L10 7L10 8.5'),
    rect(3, 8.5, 10, 12, R(2, p, 5)),
    path('M17.2 13.5L17.2 12.3L16.4 11.5L16.4 9.5L21 9.5L21 11.5L20.2 12.3L20.2 13.5'),
    rect(16, 13.5, 5.5, 7, R(1.5, p, 2.75)),
  ],
  'forceps-set': (p) => [
    round(5, 19, 2.5, p),
    round(11.5, 19, 2.5, p),
    path('M6.12 16.76L10.5 3'),
    path('M10.38 16.76L6 3'),
    path('M17 21.5C15.8 16 15.5 10 15.5 5.5C15.5 1.8 20.5 1.8 20.5 5.5C20.5 10 20.2 16 19 21.5'),
  ],
  'slide-scanner': (p) => [
    rect(6.5, 2.5, 11, 19, R(2, p, 5.5)),
    path('M6.5 7.5L17.5 7.5'),
    round(12, 13, 2.5, p),
    path('M3 18L21 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'parafilm-roll': P(4, ['unroll'], on(1, [10, 9.5], pulse(1, { t: 0, w: 0.8, r: 60 })), press(2, [15.5, 16], 0.9)),
  'cryo-glove': P(3, ['grip'], swing(ALL, [12.23, 21.5], 8)),
  'autoclave-tape': P(
    5,
    ['unroll'],
    on(1, [9.5, 9.5], pulse(1, { t: 0, w: 0.8, r: 60 })),
    on([3, 4], [16.25, 19], pulse(1, { t: 0.2, w: 0.6, x: 1 })),
  ),
  'balance-weights': P(4, ['settle'], press([0, 1], [8, 20.5], 1), press([2, 3], [18.75, 20.5], 0.8)),
  'forceps-set': P(5, ['pinch'], swing([0, 2], [8.25, 10], -5), swing([1, 3], [8.25, 10], 5)),
  'slide-scanner': P(4, ['scan'], lift(3, [12, 18], 6)),
}
