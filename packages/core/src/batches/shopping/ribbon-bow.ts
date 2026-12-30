// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ribbon-bow': 'shopping',
  'gift-card-pick': 'shopping',
  'floral-foam': 'shopping',
  'floral-tape-roll': 'shopping',
  'floral-wire': 'shopping',
  'florist-scissors': 'shopping',
  'bud-vase': 'shopping',
  'urn-planter': 'shopping',
}

export const recipes: Record<string, Recipe> = {
  'ribbon-bow': (p) => [
    path('M12 8.5C9 4.5 3.5 2.5 3 5.5S3 12.5 6 12S10.5 10 12 8.5Z'),
    path('M12 8.5C15 4.5 20.5 2.5 21 5.5S21 12.5 18 12S13.5 10 12 8.5Z'),
    path('M10.89 10.16L6.5 18.5L9.5 17.5L11.5 20L13.83 11.56'),
    path('M13.11 10.16L17.5 18.5L14.5 17.5L11.53 19.82'),
    round(12, 8.5, 2, p),
  ],
  'gift-card-pick': (p) => [
    poly(
      [
        [9.82, 2.52],
        [21.64, 4.61],
        [20.16, 12.98],
        [8.34, 10.89],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path(
      'M14.5 10C13.5 9.3 12.5 8.5 12.5 7.5C12.5 6.3 14 6 14.5 7.2C15.3 6.2 16.8 6.7 16.5 8C16.3 9 15.5 9.5 14.5 10Z',
    ),
    path('M14 16C11.5 15.5 11 13.5 11.42 11.43M14 16C16.5 16 18 14.5 18.47 12.68'),
    path('M14 16L13 21.5'),
    path(
      'M4.8 9.4C4.3 7.8 8.3 7.8 7.8 9.4C9.2 8.4 10.5 12.3 8.8 12.3C10.1 13.3 6.8 15.7 6.3 14.1C5.8 15.7 2.5 13.3 3.8 12.3C2.1 12.3 3.4 8.4 4.8 9.4z',
    ),
    path('M6.52 14.46C6.5 18 9 20.5 13 21.5'),
  ],
  'floral-foam': (p) => [
    poly(
      [
        [2.5, 15.5],
        [16.5, 15.5],
        [16.5, 21.5],
        [2.5, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M2.79 15.79L7.5 10L21.5 10L16.21 15.79M21.5 10L21.5 16L16.21 21.21'),
    path(
      'M5.5 13C5.5 12.1 8.5 12.1 8.5 13C8.5 13.9 5.5 13.9 5.5 13zM10.5 13C10.5 12.1 13.5 12.1 13.5 13C13.5 13.9 10.5 13.9 10.5 13zM15.5 12.5C15.5 11.6 18.5 11.6 18.5 12.5C18.5 13.4 15.5 13.4 15.5 12.5z',
    ),
    path('M7 12.3L5.5 4M12 12.3L12 2.5M17 11.8L19.5 4'),
    path('M12 6C12 4 13.5 3 16 3C16 5 14.5 6 12 6ZM6 7.5C6 5.5 4.5 4.5 2.5 4.5C2.5 6.5 4 7.5 6 7.5Z'),
  ],
  'floral-tape-roll': (p) => [
    round(10.5, 10.5, 8, p),
    round(10.5, 10.5, 3.5, p),
    path('M10.5 18.5C14.5 19 18 18.5 21.5 16.5L21.5 20.5C18 21.5 14.5 21.5 12 20.5'),
  ],
  'floral-wire': (p) => [
    rect(3, 8, 2.5, 13, R(1, p, 1.25)),
    rect(18, 8, 2.5, 13, R(1, p, 1.25)),
    path('M5.5 10L18 10M5.5 19L18 19'),
    path('M9.8 10L8.3 19M12.8 10L11.3 19M15.8 10L14.3 19'),
    path('M12.8 10L20 2.5'),
  ],
  'florist-scissors': (p) => [
    round(7, 17.5, 3.5, p),
    round(17, 17.5, 3.5, p),
    path('M9.5 15L17 3.5C18 7 17 9.5 13.06 12.79'),
    path('M14.5 15L7 3.5C6 7 7 9.5 10.94 12.79'),
  ],
  'bud-vase': () => [
    path(
      'M10 11L14 11L14 13C16.5 14 17.5 15.5 17.5 17.5S16.5 21 15.5 21.5L8.5 21.5C7.5 21 6.5 19.5 6.5 17.5S7.5 14 10 13Z',
    ),
    path('M12 11L12 7'),
    path(
      'M11.08 4.03 C10.45 2.61 13.55 2.61 12.92 4.03 C14.08 2.99 15.04 5.95 13.49 5.78 C14.84 6.56 12.32 8.39 12.0 6.86 C11.68 8.39 9.16 6.56 10.51 5.78 C8.96 5.95 9.92 2.99 11.08 4.03z',
    ),
    path('M12 9.5C14.5 9.5 16 8.5 16.5 6.5C14 6.5 12.5 7.5 12 9.5Z'),
  ],
  'urn-planter': () => [
    path('M5 9.5L19 9.5C19 13.5 16.5 16 12 16S5 13.5 5 9.5Z'),
    path('M3.5 9.5L20.5 9.5'),
    path('M10 15.82L10 18.5L7.5 21.5L16.5 21.5L14 18.5L14 15.82'),
    path('M12 9.5L12 3'),
    path('M12 9.5C12 6 9.5 4.5 6.5 5C7 8 9 9.5 12 9.5Z'),
    path('M12 9.5C12 6 14.5 4.5 17.5 5C17 8 15 9.5 12 9.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ribbon-bow': P(5, ['bounce'], pop(ALL, [12, 12.03], 0.12)),
  'gift-card-pick': P(6, ['sway'], swing(ALL, [12.2, 21.5], 5)),
  'floral-foam': P(5, ['bounce'], lift([3, 4], [11, 7.4], 1)),
  'floral-tape-roll': P(3, ['turn'], on(ALL, [12, 11.88], pulse(1, { t: 0, w: 0.6, r: 14 }), wave(1, { n: 2, r: 5 }))),
  'floral-wire': P(5, ['sway'], swing(ALL, [11.75, 11.75], 5)),
  'florist-scissors': P(4, ['snip'], swing([0, 2], [12, 12], 6), swing([1, 3], [12, 12], -6)),
  'bud-vase': P(4, ['sway'], swing([1, 2, 3], [13.1, 11], 5)),
  'urn-planter': P(6, ['sway'], swing([3, 4, 5], [12, 9.5], 4)),
}
