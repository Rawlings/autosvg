// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, press, pulse, rattle, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'desoldering-wick': 'industry',
  'flux-pen': 'industry',
  'solder-bath': 'industry',
  'conformal-coating-gun': 'industry',
  'esd-mat': 'industry',
  'ionizer-fan': 'industry',
  'component-drawer-cabinet': 'industry',
  'lead-bender': 'industry',
  'cable-crimping-press': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'desoldering-wick': (p) => [
    round(9, 9, 6.5, p),
    round(9, 9, 2, p),
    path('M9 15.5L21.5 15.5'),
    path('M9 20.5L21.5 20.5'),
    path('M11.5 15.5L14 20.5L16.5 15.5L19 20.5L21.5 15.5'),
  ],
  'flux-pen': (p) => [
    poly(
      [
        [15.8, 2.66],
        [19.34, 6.2],
        [10.5, 15.04],
        [6.96, 11.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [7.32, 11.85],
        [10.15, 14.68],
        [5.76, 17.37],
        [4.63, 16.24],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12.62 5.84L16.16 9.38'),
    path('M17.5 15C18.7 16.5 19.5 17.5 19.5 18.7A2 2 0 0 1 15.5 18.7C15.5 17.5 16.3 16.5 17.5 15Z'),
  ],
  'solder-bath': (p) => [
    rect(3, 14.5, 18, 7, R(2, p, 3.5)),
    round(16.5, 18, 1.5, p),
    rect(5, 10.5, 14, 4, R(0.5, p, 2)),
    rect(8.5, 2.5, 7, 4, R(1, p, 2)),
    path('M10.5 6.5L10.5 12.5M13.5 6.5L13.5 12.5'),
  ],
  'conformal-coating-gun': (p) => [
    poly(
      [
        [2.5, 3],
        [17.5, 3],
        [17.5, 8],
        [16, 10.5],
        [12, 10.5],
        [10.5, 8],
        [8, 8],
        [7, 13.5],
        [3.5, 13.5],
        [4.5, 8],
        [2.5, 8],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M14 13L14 16'),
    path('M10.5 13L9 15.5'),
    path('M17.5 13L19 15.5'),
    path('M2.5 20.5L21.5 20.5'),
    rect(11, 18, 6, 2.5, R(0.5, p, 1.25)),
  ],
  'esd-mat': (p) => [
    poly(
      [
        [6, 3.5],
        [21.5, 3.5],
        [18, 12.5],
        [2.5, 12.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(7, 8.5, 1.5, p),
    path(
      'M6.5 10L6.5 14.5C6.5 16.5 7.5 17.5 9 17.5S11 14.5 9.5 14.5S8 17.5 10.5 17.5S13 14.5 11.5 14.5S10 17.5 12.5 17.5C15.5 17.5 15 14.5 17 14.5S19 15.5 18.5 16.5',
    ),
    path('M18.5 16.5L18.5 18.5M15.5 18.5L21.5 18.5M17 21.5L20 21.5'),
  ],
  'ionizer-fan': (p) => [
    rect(2.5, 5.5, 13, 13, R(2.5, p, 6.5)),
    round(9, 12, 1.5, p),
    path('M9 10.5C8 7.5 11 6.5 12 8M10.3 12.8C13.3 13.5 12.6 16.6 10.8 16.8M7.7 12.8C5.7 15.1 3.4 13 4.4 11.3'),
    path('M18.5 8L21.5 8'),
    path('M20 6.5L20 9.5'),
    path('M18.5 16L21.5 16'),
  ],
  'component-drawer-cabinet': (p) => [
    rect(3.5, 2.5, 17, 19, R(2, p, 8.5)),
    path('M3.5 9L20.5 9M3.5 15L20.5 15'),
    path('M12 2.5L12 21.5'),
    path('M6.5 6L9 6M15 6L17.5 6M6.5 12L9 12'),
    path('M15 12L17.5 12M6.5 18L9 18M15 18L17.5 18'),
  ],
  'lead-bender': (p) => [
    poly(
      [
        [2.5, 20.5],
        [2.5, 17.5],
        [8, 17.5],
        [8, 11.5],
        [16, 11.5],
        [16, 17.5],
        [21.5, 17.5],
        [21.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(7.5, 3.5, 9, 5, R(2.5, p, 2.5)),
    pline(
      [
        [7.5, 6],
        [4.5, 6],
        [4.5, 14.5],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16.5, 6],
        [19.5, 6],
        [19.5, 14.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M10.5 3.5L10.5 8.5M13.5 3.5L13.5 8.5'),
  ],
  'cable-crimping-press': (p) => [
    poly(
      [
        [9, 2.5],
        [15, 2.5],
        [15, 10.5],
        [12, 8.5],
        [9, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 17.5],
        [15, 17.5],
        [16.5, 21.5],
        [7.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(9, 12.5, 6.5, 3.5, R(1, p, 1.75)),
    round(18.5, 14.5, 3, p),
    path('M9 14.25C5 14.25 6.5 20 2.5 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'desoldering-wick': P(
    5,
    ['slide'],
    on([0, 1], [9, 9], pulse(1, { t: 0, w: 0.6, r: -20 })),
    on([2, 3, 4], [15, 18], pulse(1, { t: 0.2, w: 0.6, x: 0.8 })),
  ),
  'flux-pen': P(4, ['drip'], lift(3, [17.5, 17.85], -1)),
  'solder-bath': P(5, ['dip'], press([3, 4], [12, 12.5], 1.2)),
  'conformal-coating-gun': P(6, ['rattle'], rattle([1, 2, 3], [14, 14.5], 0.8)),
  'esd-mat': P(4, ['flicker'], flicker(3, [18.5, 19])),
  'ionizer-fan': P(
    6,
    ['spin'],
    on(2, [9, 12], wave(1, { n: 1, r: 30 })),
    on([3, 4, 5], [20, 12], pulse(1, { t: 0.2, w: 0.6, x: 0.8 })),
  ),
  'component-drawer-cabinet': P(5, ['slide'], rattle(3, [12, 9], 0.9)),
  'lead-bender': P(5, ['press'], press([1, 2, 3, 4], [12, 9], 1.2)),
  'cable-crimping-press': P(5, ['press'], press(0, [12, 6.28], 1.4)),
}
