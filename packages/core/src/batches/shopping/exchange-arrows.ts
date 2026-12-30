// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'exchange-arrows': 'shopping',
  'loan-house': 'shopping',
  'mortgage-document': 'shopping',
  'tax-form': 'shopping',
  payslip: 'shopping',
  'contactless-card': 'shopping',
  'mobile-payment': 'shopping',
  'auction-gavel': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'exchange-arrows': () => [path('M4 8L20 8'), path('M16 4L20 8L16 12'), path('M20 16L4 16'), path('M8 12L4 16L8 20')],
  'loan-house': (p) => [
    pline(
      [
        [3, 11],
        [12, 3.5],
        [21, 11],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [5, 9.4],
        [5, 20.5],
        [19, 20.5],
        [19, 9.4],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path(
      'M14 11.5c-.5-.5-1.2-.8-2-.8-1.2 0-2 .6-2 1.5 0 1.9 4 .9 4 2.8 0 .9-.8 1.5-2 1.5-.8 0-1.5-.3-2-.8M12 9.2v1.5M12 16.5v1.5',
    ),
  ],
  'mortgage-document': (p) => [
    path('M4.5 3L14.5 3L19.5 8L19.5 21L4.5 21Z'),
    path('M14.5 3L14.5 8L19.5 8'),
    pline(
      [
        [7, 14.5],
        [12, 10.5],
        [17, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [8.5, 13.3],
        [8.5, 18.5],
        [15.5, 18.5],
        [15.5, 13.3],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10.75 18.5L10.75 15.5L13.25 15.5L13.25 18.5'),
  ],
  'tax-form': (p) => [
    path('M4.5 2.5L14.5 2.5L19.5 7.5L19.5 21.5L4.5 21.5Z'),
    path('M14.5 2.5L14.5 7.5L19.5 7.5'),
    rect(7.5, 5.5, 4.5, 3, R(0.5, p, 1.5)),
    path('M7.5 11L16.5 11'),
    path(
      'M12 14.7C11.6 14.2 10.9 14 10 14C8.8 14 8 14.5 8 15.2C8 16.7 12 16 12 17.5C12 18.2 11.2 18.7 10 18.7C9.1 18.7 8.4 18.4 8 17.9M10 12.9L10 14M10 18.7L10 19.8',
    ),
    path('M14 16.5L16.5 16.5'),
  ],
  payslip: (p) => [
    poly(
      [
        [5, 2.5],
        [19, 2.5],
        [19, 21.5],
        [16.67, 19.5],
        [14.33, 21.5],
        [12, 19.5],
        [9.67, 21.5],
        [7.33, 19.5],
        [5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path(
      'M14 7C13.6 6.4 12.9 6.1 12 6.1C10.8 6.1 10 6.7 10 7.6C10 9.5 14 8.5 14 10.4C14 11.3 13.2 11.9 12 11.9C11.1 11.9 10.4 11.6 10 11M12 5L12 6.1M12 11.9L12 13',
    ),
    path('M8 15L16 15'),
    path('M8 17.5L13 17.5'),
  ],
  'contactless-card': (p) => [
    rect(2.5, 6, 13.5, 12, R(2, p, 6)),
    path('M2.5 10L16 10'),
    path('M18.5 9.5C19.5 11 19.5 13 18.5 14.5'),
    path('M20.5 7.5C22 10.2 22 13.8 20.5 16.5'),
  ],
  'mobile-payment': (p) => [
    rect(5, 2.5, 14, 19, R(2.5, p, 7)),
    path(
      'M14 9.7C13.5 9.2 12.8 8.9 12 8.9C10.8 8.9 10 9.5 10 10.4C10 12.3 14 11.3 14 13.2C14 14.1 13.2 14.7 12 14.7C11.2 14.7 10.5 14.4 10 13.9M12 7.2L12 8.9M12 14.7L12 16.4',
    ),
    path('M10 18.5L14 18.5'),
  ],
  'auction-gavel': (p) => [
    poly(
      [
        [9, 7],
        [13, 3],
        [20, 10],
        [16, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12.5 10.5L3.5 19.5'),
    path('M12 20.5L20.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'exchange-arrows': P(4, ['rattle'], press([0, 1], [12, 8], 1.5)),
  'loan-house': P(3, ['pop'], pop(2, [12, 13.6], 0.15)),
  'mortgage-document': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'tax-form': P(6, ['lift'], lift(ALL, [12, 21.5], 1)),
  payslip: P(4, ['lift'], lift(ALL, [12, 21.34], 1)),
  'contactless-card': P(4, ['pop'], pop([2, 3], [18.5, 12], 0.1)),
  'mobile-payment': P(3, ['pop'], pop(1, [12, 11.8], 0.12)),
  'auction-gavel': P(3, ['swing'], swing([0, 1], [3.5, 19.5], -18)),
}
