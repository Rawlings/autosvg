// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wedding-favor': 'holidays',
  'just-married-sign': 'holidays',
  'wedding-program': 'holidays',
  'bridal-veil-comb': 'holidays',
  'tiered-dessert-stand': 'holidays',
  'flower-petals': 'holidays',
  'bride-bouquet-toss': 'holidays',
  'wedding-bell': 'holidays',
  'bow-and-arrow-cupid': 'holidays',
  chuppah: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'wedding-favor': () => [
    path('M9 9.5C5.5 12 4 14 4 16.5C4 20 7.5 21.5 12 21.5S20 20 20 16.5C20 14 18.5 12 15 9.5Z'),
    path('M9 9.5L6.5 3.5C8.5 4.5 10 2.5 12 3.5S15.5 4.5 17.5 3.5L15 9.5'),
    path(
      'M12 18.5C9.8 17.2 9 16.3 9 15.2C9 14.4 9.6 13.8 10.4 13.8C11.1 13.8 11.6 14.2 12 14.8C12.4 14.2 12.9 13.8 13.6 13.8C14.4 13.8 15 14.4 15 15.2C15 16.3 14.2 17.2 12 18.5Z',
    ),
  ],
  'just-married-sign': (p) => [
    path('M7 7L12 2.5L17 7'),
    rect(3, 7, 18, 9.5, R(2, p, 4.75)),
    path(
      'M12 14.5C9.8 13.2 9 12.3 9 11.2C9 10.4 9.6 9.8 10.4 9.8C11.1 9.8 11.6 10.2 12 10.8C12.4 10.2 12.9 9.8 13.6 9.8C14.4 9.8 15 10.4 15 11.2C15 12.3 14.2 13.2 12 14.5Z',
    ),
    path('M7 16.5L7 19M17 16.5L17 19'),
    rect(5.5, 19, 3, 2.5, R(0.8, p, 1.25)),
    rect(15.5, 19, 3, 2.5, R(0.8, p, 1.25)),
  ],
  'wedding-program': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    round(10, 8.5, 2.5, p),
    round(14, 8.5, 2.5, p),
    path('M8 14.5L16 14.5'),
    path('M9.5 17.5L14.5 17.5'),
  ],
  'bridal-veil-comb': () => [
    path('M6 3v4M9 3v4M12 3v4M15 3v4'),
    path('M4.5 7L16.5 7'),
    path('M6 7C5.5 13 4.5 17 3 20.5C8 22 16 22 21 20C17 17 16 12 15 7'),
    path('M10 7C10 12.5 12 17.5 16.04 21.25'),
  ],
  'tiered-dessert-stand': (p) => [
    round(12, 4.5, 1.5, p),
    path('M12 6L12 7.8M12 10.8L12 18.8'),
    path('M6 9.3C6 8.5 8.7 7.8 12 7.8S18 8.5 18 9.3S15.3 10.8 12 10.8S6 10.1 6 9.3Z'),
    path('M2.5 19.5C2.5 18.3 6.7 17.5 12 17.5S21.5 18.3 21.5 19.5S17.3 21.5 12 21.5S2.5 20.7 2.5 19.5Z'),
    path('M5.04 18.1C5 13.8 10 13.8 10 17.6M14 17.6C14 13.8 19 13.8 18.96 18.1'),
  ],
  'flower-petals': () => [
    path(
      'M10.08 10.99C6.48 11.07 3.94 9.18 3.44 6.73C3.40 4.92 4.67 4.65 5.66 4.68C5.98 3.73 6.67 2.63 8.35 3.29C10.49 4.60 11.39 7.63 10.08 10.99z',
    ),
    path('M10.08 10.99C8.77 9.46 8.52 8.41 8.44 7.25'),
    path(
      'M13.91 12.45C12.89 8.99 14.06 6.05 16.30 4.93C18.03 4.42 18.63 5.57 18.86 6.55C19.86 6.60 21.10 6.99 20.90 8.78C20.19 11.19 17.49 12.84 13.91 12.45z',
    ),
    path('M13.91 12.45C15.04 10.79 15.99 10.28 17.09 9.90'),
    path(
      'M5.65 17.96C6.81 14.55 9.45 12.81 11.93 13.18C13.64 13.76 13.46 15.04 13.09 15.97C13.88 16.59 14.67 17.62 13.48 18.97C11.52 20.53 8.36 20.34 5.65 17.96z',
    ),
    path('M5.65 17.96C7.53 17.25 8.60 17.38 9.72 17.70'),
  ],
  'bride-bouquet-toss': (p) => [
    path(
      'M10 11C8 9 9 6.5 11 6.5C10.5 4 13.5 2.5 15.5 4C17.5 2.5 20 4.5 19 6.5C21.5 7 21.5 10 19.5 11C21 13 19 15.5 17 14.5C16 16 14 16 13 14Z',
    ),
    round(15, 9, 1.5, p),
    pline(
      [
        [10, 11],
        [6.5, 17.5],
        [13, 14],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M2.5 16C3 13 4 11 6 9'),
    path('M9 21.5C10.5 19 12 17.7 14 17'),
  ],
  'wedding-bell': () => [
    path(
      'M8.30 8.50C6.26 7.95 5.16 9.56 4.56 11.78C4.09 13.56 3.49 14.36 2.47 15.32L9.94 17.32C9.54 15.97 9.42 14.99 9.89 13.21C10.49 10.99 10.34 9.05 8.30 8.50z',
    ),
    path(
      'M15.70 8.50C13.66 9.05 13.51 10.99 14.11 13.21C14.58 14.99 14.46 15.97 14.06 17.32L21.53 15.32C20.51 14.36 19.91 13.56 19.44 11.78C18.84 9.56 17.74 7.95 15.70 8.50z',
    ),
    path('M12 5.5C10 2.5 6.5 2.5 6.5 4.5S10 6.5 12 5.5ZM12 5.5C14 2.5 17.5 2.5 17.5 4.5S14 6.5 12 5.5Z'),
    dot(5.5, 20),
    dot(18.5, 20),
  ],
  'bow-and-arrow-cupid': (p) => [
    path('M4 8C11.5 5.5 18.5 12.5 16 20'),
    pline(
      [
        [4, 8],
        [7, 17],
        [16, 20],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M3 21L17.5 9.5'),
    path(
      'M17.5 9.5C15 8 14 6.8 14 5.2C14 4 14.9 3 16 3C16.7 3 17.2 3.4 17.5 4C17.8 3.4 18.3 3 19 3C20.1 3 21 4 21 5.2C21 6.8 20 8 17.5 9.5Z',
    ),
  ],
  chuppah: () => [
    path('M2.5 7.5L12 3L21.5 7.5'),
    path(
      'M2.5 7.5C4.1 9.5 5.7 9.5 7.25 7.5C8.85 9.5 10.45 9.5 12 7.5C13.6 9.5 15.2 9.5 16.75 7.5C18.35 9.5 19.95 9.5 21.5 7.5',
    ),
    path('M4 8.73L4 21.5'),
    path('M20 8.74L20 21.5'),
    path('M8.5 8.73L8.5 18.5'),
    path('M15.5 8.75L15.5 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wedding-favor': P(3, ['swing'], swing(ALL, [12, 21.5], 7)),
  'just-married-sign': P(6, ['swing'], swing(ALL, [12, 2.5], 8)),
  'wedding-program': P(5, ['lift'], lift(ALL, [12, 21.5], 1)),
  'bridal-veil-comb': P(4, ['swing'], swing([2, 3], [10.5, 7], 5)),
  'tiered-dessert-stand': P(5, ['lift'], lift(ALL, [12, 21.5], 0.8)),
  'flower-petals': P(6, ['lift'], lift(ALL, [12.18, 11.53], 1.2)),
  'bride-bouquet-toss': P(5, ['lift'], lift([0, 1, 2], [14.08, 10.09], 1.5)),
  'wedding-bell': P(5, ['swing'], swing([0, 3], [8.3, 8.5], 9), swing([1, 4], [15.7, 8.5], -9)),
  'bow-and-arrow-cupid': P(4, ['press'], press([1, 2], [10.25, 14.5], 1)),
  chuppah: P(6, ['swing'], swing(1, [12, 8], 3)),
}
