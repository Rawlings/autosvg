// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'stacking-rings': 'baby',
  'shape-sorter': 'baby',
  'soft-block': 'baby',
  'baby-onesie': 'baby',
  'baby-mitten': 'baby',
  'baby-hat': 'baby',
  'baby-sock': 'baby',
  'baby-blanket': 'baby',
  'baby-thermometer': 'baby',
  'baby-nail-scissors': 'baby',
  'outlet-cover': 'baby',
  'cabinet-lock': 'baby',
  'baby-footprint': 'baby',
  'baby-face': 'baby',
  'crawling-baby': 'baby',
  'swaddled-baby': 'baby',
  stork: 'baby',
}

export const recipes: Record<string, Recipe> = {
  'stacking-rings': (p) => [
    round(12, 4.5, 2, p),
    rect(8, 6.5, 8, 4, R(2, p, 2)),
    rect(6.5, 10.5, 11, 4, R(2, p, 2)),
    rect(5, 14.5, 14, 4, R(2, p, 2)),
    path('M4 21L20 21'),
  ],
  'shape-sorter': (p) => [
    rect(3, 4, 18, 16, R(2, p, 8)),
    round(8.5, 9.5, 2.5, p),
    rect(13, 7, 5, 5, 0),
    path('M12 13.5L15 17.5L9 17.5Z'),
  ],
  'soft-block': (p) => [
    rect(3, 8, 13, 13, R(2.5, p, 6.5)),
    pline(
      [
        [4.57, 8.18],
        [8.5, 3.5],
        [20.5, 3.5],
        [20.5, 15.5],
        [15.82, 19.43],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M15.45 8.94L20.06 3.94'),
    pline(
      [
        [6.5, 18],
        [9.5, 11],
        [12.5, 18],
      ],
      [0, 1, 0],
      p,
    ),
    path('M7.59 15.5L11.41 15.5'),
  ],
  'baby-onesie': () => [
    path(
      'M9 3C9 6 15 6 15 3L21 6.5L18.5 10.5L17 9.5L17 16C14.5 16.5 14 18.5 14 21L10 21C10 18.5 9.5 16.5 7 16L7 9.5L5.5 10.5L3 6.5Z',
    ),
    dot(11, 18.5),
    dot(13, 18.5),
  ],
  'baby-mitten': (p) => [
    path(
      'M5.5 16L5.5 9.5C5.5 6 7.5 3.5 10.5 3.5S15.5 6 15.5 9.5L15.5 11.5C17.5 9.7 19.5 10.7 19 12.7C18.5 14.5 16.5 14.5 15.5 16Z',
    ),
    rect(4.5, 16, 12, 5, R(2, p, 2.5)),
    path('M10.5 12.5C9 11.5 8 10.6 8 9.5A1.3 1.3 0 0 1 10.5 9A1.3 1.3 0 0 1 13 9.5C13 10.6 12 11.5 10.5 12.5Z'),
  ],
  'baby-hat': (p) => [
    path('M4 17C4 11 7.5 6 12 6S20 11 20 17Z'),
    rect(3, 16, 18, 5, R(2.5, p, 2.5)),
    round(12, 4.5, 2, p),
  ],
  'baby-sock': () => [
    path('M7 3L15 3L15 11C15 13 15.5 14 17 15.5S18 19.5 16.5 20.5S13 21.5 11.5 20L8.5 17C7.5 16 7 14.7 7 13.5Z'),
    path('M7 6.5L15 6.5'),
    path('M8.5 17C10.5 16.5 12 14.5 11.5 12.5'),
  ],
  'baby-blanket': (p) => [
    rect(3.5, 4, 17, 12.5, R(2, p, 6.25)),
    path('M6 16.5L6 20.5'),
    path('M10 16.5L10 20.5'),
    path('M14 16.5L14 20.5'),
    path('M18 16.5L18 20.5'),
    path('M12 13C10 11.8 8.5 10.5 8.5 9A1.8 1.8 0 0 1 12 8.4A1.8 1.8 0 0 1 15.5 9C15.5 10.5 14 11.8 12 13Z'),
  ],
  'baby-thermometer': () => [
    path(
      'M6 13.3C4.8 14.1 4 15.3 4 16.8C4 19.1 6 21 8.5 21S13 19.1 13 16.8C13 15.3 12.2 14.1 11 13.3L11 6C11 2.7 6 2.7 6 6Z',
    ),
    path('M8.5 9L8.5 17'),
    path('M17 11.5C15.5 10.5 14 9.3 14 7.8C14 5.8 16.5 5.6 17 7.1C17.5 5.6 20 5.8 20 7.8C20 9.3 18.5 10.5 17 11.5Z'),
  ],
  'baby-nail-scissors': (p) => [
    round(7, 16.5, 3.5, p),
    round(17, 16.5, 3.5, p),
    path('M9 13.6C13 11 15.5 8 14.5 4'),
    path('M15 13.6C11 11 8.5 8 9.5 4'),
  ],
  'outlet-cover': (p) => [
    pline(
      [
        [10, 19],
        [3, 19],
        [3, 3],
        [19, 3],
        [19, 10],
      ],
      [0, 2.5, 2.5, 2.5, 0],
      p,
    ),
    dot(8, 10),
    dot(14, 10),
    path('M17 13L21.5 14.5C21.5 18 20 20 17 21.5C14 20 12.5 18 12.5 14.5Z'),
  ],
  'cabinet-lock': (p) => [
    path('M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z'),
    path('M12 3L12 6'),
    path('M12 18L12 21'),
    rect(7, 11, 10, 7, R(2, p, 3.5)),
    path('M9 11V9a3 3 0 0 1 6 0v2'),
  ],
  'baby-footprint': (p) => [
    path(
      'M9 9C13 7.5 18 10 17 14C16.5 16 15 16.5 15 18.5S14 21.3 12 21.3S9 20 9 18C9 15.5 6.5 14.5 6.5 12.5C6.5 10.7 7.5 9.5 9 9Z',
    ),
    round(8, 5, 2, p),
    dot(12, 4),
    dot(15, 5),
    dot(17.5, 7),
  ],
  'baby-face': (p) => [
    round(12, 13, 8, p),
    path('M12 5C11.5 2.5 15 2 15 4S13 5.5 12.94 5.05'),
    dot(9, 12),
    dot(15, 12),
    path('M9.5 16C11 17.5 13 17.5 14.5 16'),
  ],
  'crawling-baby': (p) => [
    round(17, 8, 3.5, p),
    path('M14.32 10.25C10 8 5.5 9.5 5.5 14'),
    pline(
      [
        [5.5, 14],
        [9, 18.5],
        [3, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [14.32, 10.25],
        [15.5, 14.5],
        [15.5, 18.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'swaddled-baby': (p) => [
    round(12, 8, 2.5, p),
    path('M12 3C16.5 3 18.5 6 18.5 11C18.5 16 15.5 19.5 12 21C8.5 19.5 5.5 16 5.5 11C5.5 6 7.5 3 12 3Z'),
    path('M5.51 11.52C8.5 13 11 15.5 12.8 17.5'),
    path('M18.49 11.52C16 14 13 15.5 9.5 16'),
  ],
  stork: () => [
    path(
      'M3 21C3 14 4.5 11 6 8.5C7 6.8 9 3.5 11.5 3.5C14 3.5 15.5 5 16 7L21.5 9.5L15.5 10C14 12 10.5 11.5 9.5 14C8.5 16.5 9 18.5 9 21',
    ),
    dot(11.5, 7.5),
    path('M18.5 9.8L17.5 14'),
    path('M17.5 14C15.5 16 13.5 16.5 13.5 18.5S15.5 21 17.5 21S21.5 20.5 21.5 18.5S19.5 16 17.5 14Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'stacking-rings': P(5, ['pop'], pop(ALL, [12, 21], 0.08)),
  'shape-sorter': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'soft-block': P(5, ['bounce'], lift(ALL, [11.75, 21], 1)),
  'baby-onesie': P(3, ['swing'], swing(ALL, [12, 3], 6)),
  'baby-mitten': P(3, ['swing'], swing(ALL, [11.79, 21], 6)),
  'baby-hat': P(3, ['lift'], lift(ALL, [12, 21], 1)),
  'baby-sock': P(3, ['swing'], swing(ALL, [12.45, 3], 6)),
  'baby-blanket': P(6, ['swing'], swing(ALL, [12, 4], 6)),
  'baby-thermometer': P(3, ['pop'], pop(2, [17, 8.81], 0.15)),
  'baby-nail-scissors': P(
    4,
    ['press'],
    on([0, 2], [12, 11], pulse(1, { t: 0, w: 0.7, r: -6 })),
    on([1, 3], [12, 11], pulse(1, { t: 0.3, w: 0.7, r: 6 })),
  ),
  'outlet-cover': P(4, ['pop'], pop(3, [17, 17.25], 0.15)),
  'cabinet-lock': P(5, ['swing'], swing([3, 4], [12, 6], 6)),
  'baby-footprint': P(5, ['pop'], pop(ALL, [12, 12.15], 0.1)),
  'baby-face': P(5, ['swing'], swing(ALL, [12, 21], 6)),
  'crawling-baby': P(4, ['lift'], lift(ALL, [11.75, 18.5], 1)),
  'swaddled-baby': P(4, ['swing'], swing(ALL, [12, 21], 6)),
  stork: P(4, ['swing'], swing([2, 3], [18.5, 9.8], 8)),
}
