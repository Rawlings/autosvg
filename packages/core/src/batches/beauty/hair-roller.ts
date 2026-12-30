// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hair-roller': 'beauty',
  'tint-brush': 'beauty',
  'tint-bowl': 'beauty',
  'color-tube': 'beauty',
  'bleach-tub': 'beauty',
  'spray-mist-bottle': 'beauty',
  'hood-dryer': 'beauty',
  'diffuser-attachment': 'beauty',
  'salon-cape': 'beauty',
  'neck-duster': 'beauty',
  'shampoo-basin': 'beauty',
  'hair-steamer': 'beauty',
  'mannequin-head': 'beauty',
  wig: 'beauty',
  'wig-stand': 'beauty',
  'hair-extension': 'beauty',
  braid: 'beauty',
  ponytail: 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'hair-roller': () => [
    path('M17 6.5c-1.7 0-3 2.5-3 5.5s1.3 5.5 3 5.5s3-2.5 3-5.5s-1.3-5.5-3-5.5z'),
    path('M17 6.5H7c-1.7 0-3 2.5-3 5.5s1.3 5.5 3 5.5h10'),
    path('M7.5 6.5v-2.5M11 6.5v-2.5M14.5 6.5v-2.5M7.5 17.5v2.5M11 17.5v2.5M14.5 17.5v2.5'),
  ],
  'tint-brush': (p) => [
    path(
      'M10.29 8.05L13.83 4.51C14.54 3.81 15.24 3.81 15.95 4.51L19.49 8.05C20.19 8.76 20.19 9.46 19.49 10.17L15.95 13.71Z',
    ),
    path('M16.83 5.4L14.36 7.87M18.6 7.17L16.13 9.64'),
    poly(
      [
        [10.29, 8.05],
        [15.95, 13.71],
        [13.83, 15.83],
        [8.17, 10.17],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M9.94 11.94L4.07 18.8C3.36 19.51 4.49 20.64 5.2 19.93L12.06 14.06'),
  ],
  'tint-bowl': (p) => [
    path('M3 13L19 13C19 18 15.5 21.5 11 21.5S3 18 3 13Z'),
    path('M11 13L16.5 8'),
    poly(
      [
        [17.93, 2.43],
        [21.82, 6.32],
        [17.57, 10.57],
        [13.68, 6.68],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16.5 5.5L19.57 8.57'),
  ],
  'color-tube': (p) => [
    rect(5.5, 2.5, 13, 2.5, R(0.75, p, 1.25)),
    path('M6.5 5L8.5 17h7L17.5 5'),
    rect(9.5, 17, 5, 4.5, R(1, p, 2.25)),
    path('M12 8c1 1.4 1.8 2.3 1.8 3.4a1.8 1.8 0 0 1-3.6 0C10.2 10.3 11 9.4 12 8z'),
  ],
  'bleach-tub': (p) => [
    path('M5 10h14v9.5c0 1.2-.8 2-2 2H7c-1.2 0-2-.8-2-2z'),
    path('M5 10c1-3 3-4 5-3s3.5 1.5 4.5 3'),
    path('M12.56 8.27L19.5 3'),
    rect(8.5, 13.5, 7, 4, R(1, p, 2)),
  ],
  'spray-mist-bottle': (p) => [
    rect(10.5, 12, 9, 9.5, R(2.5, p, 4.5)),
    path('M12.5 12L12.5 8.5L10 8.5L10 4.5L17 4.5C18.5 4.5 19.5 6 19.5 7.5L17 8.5L17 12'),
    path('M12.5 8.5L11.23 12.73'),
    path('M7.5 4L4.5 3M7.5 6.5L4.5 6.5M7.5 9L4.5 10'),
  ],
  'hood-dryer': (p) => [
    path('M4 12C4 6.5 7 3 11 3s7 3.5 7 9z'),
    round(11, 15, 3, p),
    path('M5 21.5c.5-2 2.5-3 6-3s5.5 1 6 3'),
    path('M17.23 7.6C19.5 8 20.5 9.5 20.5 11.5L20.5 21.5'),
  ],
  'diffuser-attachment': () => [
    path('M3.5 10h17c0 3.5-2 5-5.5 5.5v5.5H9v-5.5c-3.5-.5-5.5-2-5.5-5.5z'),
    path('M5.5 10V5M9 10V3.5M12 10V5M15 10V3.5M18.5 10V5'),
  ],
  'salon-cape': () => [
    path('M9.5 3c0 1.7 1 2.8 2.5 2.8s2.5-1.1 2.5-2.8c3.5 1.5 5.5 8 6.5 16.5c-4 2.5-14 2.5-18 0C4 11 6 4.5 9.5 3z'),
    path('M9 11l-1.5 8.5M15 11l1.5 8.5'),
  ],
  'neck-duster': (p) => [
    path('M8.5 11.5C5 10 3.5 6 6 4c1.5-1 3 0 3.5-.5c1-1.5 4-1.5 5 0c.5.5 2-.5 3.5.5c2.5 2 1 6-2.5 7.5z'),
    path('M9.5 11.5L8 7M12 11.5V6.5M14.5 11.5L16 7'),
    rect(8, 11.5, 8, 2.5, R(0.75, p, 1.25)),
    path('M10.5 14l-.5 6c0 2 4 2 4 0l-.5-6'),
  ],
  'shampoo-basin': () => [
    path('M2.5 5L8 5C8 10 16 10 16 5L21.5 5C21.5 11 17.5 15 12 15S2.5 11 2.5 5Z'),
    path('M9.57 14.72L8.5 19.5L15.5 19.5L14.43 14.72'),
  ],
  'hair-steamer': (p) => [
    path('M3.5 10C3.5 5.5 6.5 3 10 3s6.5 2.5 6.5 7z'),
    path('M6.5 12.5c-1 1.5 1 2.5 0 4M10 12.5c-1 1.5 1 2.5 0 4M13.5 12.5c-1 1.5 1 2.5 0 4'),
    path('M15.61 6.21C18.5 6 19.5 7.5 19.5 10L19.5 17'),
    rect(16, 17, 5.5, 4.5, R(1, p, 2.25)),
  ],
  'mannequin-head': (p) => [
    path('M12 2.5c4 0 6 3 6 6.5s-2.5 7-6 7s-6-3.5-6-7s2-6.5 6-6.5z'),
    path('M6 9.5c3.5 0 6.5-1 8-3.5c.8 1.8 2 2.8 4 3.2'),
    path('M9.5 15.3V18h5v-2.7'),
    rect(7.5, 18, 9, 3.5, R(1, p, 1.75)),
  ],
  wig: () => [
    path(
      'M12 3c-5 0-8 3.5-8 9c0 3-.5 5-1.5 6.5c1.5 2 4 2.5 6 1V11c3 0 5.5-1 7-3.5c0 1.5 0 2.5 0 3.5v8.5c2 1.5 4.5 1 6-1c-1-1.5-1.5-3.5-1.5-6.5c0-5.5-3-9-8-9z',
    ),
  ],
  'wig-stand': () => [
    path(
      'M7 13c-2 0-2.5-1-2-2C5.5 5 8 2.5 12 2.5S18.5 5 19 11c.5 1 0 2-2 2c-1 0-1.5-1-1.5-4c-3 0-5-1-6-2.5c0 1.5-.5 2.5-1 2.5c0 3-.5 4-1.5 4z',
    ),
    path('M12 8.49L12 21'),
    path('M7 21L17 21'),
  ],
  'hair-extension': (p) => [
    rect(3, 3, 18, 3.5, R(1, p, 1.75)),
    path('M6 6.5c-2 5 2 9 0 14M10 6.5c-2 5 2 9 0 14M14 6.5c-2 5 2 9 0 14M18 6.5c-2 5 2 9 0 14'),
  ],
  braid: () => [
    path(
      'M9 3.5C10.5 2.5 13.5 2.5 15 3.5c3 1.5 3 4 .5 5.25c2.5 1.25 2.5 4.25 0 5.5c1.5 1.25 0 3.25-1.5 3.25h-4c-1.5 0-3-2-1.5-3.25c-2.5-1.25-2.5-4.25 0-5.5C6 7.5 6 5 9 3.5z',
    ),
    path('M8.5 8.75L12 11.5l3.5-2.75M8.5 14.25L12 17l3.5-2.75M9.5 4.5L12 6.5l2.5-2'),
    path('M11 17.5l-2 4M12 17.5v4M13 17.5l2 4'),
  ],
  ponytail: (p) => [
    round(10, 11, 6.5, p),
    path('M3.6 10C8 10.5 12 9 13.61 5.59'),
    path('M14.83 6.65C18.5 4 21.5 6.5 21 10.5C20.6 13.5 20 16 21.5 19.5C17.5 19 15.5 16 16.41 12.07'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hair-roller': P(3, ['swing'], swing(ALL, [12, 12], 10)),
  'tint-brush': P(4, ['swing'], swing(ALL, [11.93, 12.07], 10)),
  'tint-bowl': P(4, ['swing'], swing([1, 2, 3], [11, 13], -8)),
  'color-tube': P(4, ['press'], press(ALL, [12, 12], 0.8)),
  'bleach-tub': P(4, ['lift'], lift([1, 2], [12.25, 6.5], 1)),
  'spray-mist-bottle': P(4, ['press'], press(2, [11.87, 10.62], 0.8)),
  'hood-dryer': P(4, ['press'], press(0, [11, 7.5], 0.8)),
  'diffuser-attachment': P(2, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'salon-cape': P(2, ['swing'], swing(ALL, [12, 3], 6)),
  'neck-duster': P(4, ['swing'], swing(ALL, [12, 21.5], 10)),
  'shampoo-basin': P(2, ['press'], press(0, [12, 10], 0.8)),
  'hair-steamer': P(4, ['lift'], lift(1, [10, 14.5], 1)),
  'mannequin-head': P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  wig: P(1, ['swing'], swing(ALL, [12, 3], 6)),
  'wig-stand': P(3, ['swing'], swing(0, [12, 9], 6)),
  'hair-extension': P(2, ['swing'], swing(ALL, [12, 3], 6)),
  braid: P(3, ['swing'], swing(ALL, [12, 2.75], 6)),
  ponytail: P(3, ['swing'], swing(2, [15, 7], 10)),
}
