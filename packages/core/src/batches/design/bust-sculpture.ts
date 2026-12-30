// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, stagger, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bust-sculpture': 'design',
  'torso-sculpture': 'design',
  'statue-head': 'design',
  'relief-carving': 'design',
  'stone-tablet': 'design',
  'rosetta-stone': 'design',
  'cuneiform-tablet': 'design',
  'papyrus-roll': 'design',
  'greek-vase': 'design',
  urn: 'design',
}

export const recipes: Record<string, Recipe> = {
  'bust-sculpture': (p) => [
    path('M12 2.5C14.3 2.5 15.5 4.1 15.5 6.5S13.8 11.5 12 11.5S8.5 8.9 8.5 6.5S9.7 2.5 12 2.5Z'),
    path('M5 18C5 15 7.5 14 10 13.7L12 15.5L14 13.7C16.5 14 19 15 19 18Z'),
    rect(7, 18, 10, 3.5, R(0.5, p, 1.75)),
  ],
  'torso-sculpture': (p) => [
    path(
      'M9.5 3L14.5 3C14.5 4.5 16.5 5 18.5 6C18 8.5 16.5 9 16.5 11S17.5 14.5 17.5 18L6.5 18C6.5 14.5 7.5 13 7.5 11S6 8.5 5.5 6C7.5 5 9.5 4.5 9.5 3Z',
    ),
    path('M12 10L12 14.5'),
    path('M8.5 8C9.5 9.2 11 9.2 12 8C13 9.2 14.5 9.2 15.5 8'),
    rect(5.5, 18, 13, 3.5, R(0.5, p, 1.75)),
  ],
  'statue-head': (p) => [
    path(
      'M9.5 18L9.5 14.5C7 13.5 5.5 11.5 5.5 9C5.5 5.5 8.3 3 11.7 3C15 3 17.5 5.3 17.5 8.5L19 12L17.5 12L17.5 14.5C17.5 15.7 16.5 16.3 15 16L14 16L14 18',
    ),
    path('M5.85 6.95C8 7.5 10 6.5 11 5C11.5 7 13 8 15 8'),
    dot(14, 10),
    rect(5.5, 18, 12, 3.5, R(0.5, p, 1.75)),
  ],
  'relief-carving': (p) => [
    rect(3, 3, 18, 18, R(1.5, p, 9)),
    path(
      'M9 18L9 15C7.5 14 6.5 12.5 6.5 10.5C6.5 7.8 8.6 6 11.5 6S16.2 7.8 16.2 10.5L17.5 13.3L16 13.3L16 14.8C16 15.8 15.2 16.3 14 16L13.5 16L13.5 18Z',
    ),
    path('M5.5 18L18.5 18'),
  ],
  'stone-tablet': () => [
    path('M5 21V9c0-4 3-6 7-6s7 2 7 6v12z'),
    path('M8.5 10L15.5 10M8.5 14L15.5 14M8.5 17.5L12.5 17.5'),
  ],
  'rosetta-stone': (p) => [
    poly(
      [
        [8, 3],
        [16, 4],
        [19, 7.5],
        [19, 21],
        [5, 21],
        [5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 8L15 8'),
    path('M8 12.5L10 12.5M13 12.5L16 12.5'),
    path('M8 17C9 15.5 10 15.5 10.7 17S12.5 18.5 13.4 17S15.2 15.5 16 17'),
  ],
  'cuneiform-tablet': (p) => [
    rect(4.5, 3, 15, 18, R(4, p, 7.5)),
    path('M7.5 6.5L10.5 6.5L9 8.8ZM9 8.8L9 11'),
    path('M13.5 6.5L13.5 9.5L16.5 8Z'),
    path('M7.5 13.5L7.5 17.5L10.5 15.5Z'),
    path('M13.5 14L16.5 14L15 16.3ZM15 16.3L15 18.5'),
  ],
  'papyrus-roll': (p) => [
    rect(3, 3, 5, 18, R(2.5, p, 2.5)),
    path('M7.82 4.5L21 4.5L19.5 7.5L21 11L19.5 15L21 17.5L20 19.5L7.82 19.5'),
    path('M11.5 9L16.5 9M11.5 12.5L16.5 12.5M11.5 16L14.5 16'),
  ],
  'greek-vase': () => [
    path(
      'M10 3L10 6.5C7 7.5 5.5 10 5.5 12.5C5.5 16 8 18.5 9.5 19L9.5 21L14.5 21L14.5 19C16 18.5 18.5 16 18.5 12.5C18.5 10 17 7.5 14 6.5L14 3',
    ),
    path('M8.5 3L15.5 3'),
    path('M10 4.5C6 4.5 4.5 7 6 10M14 4.5C18 4.5 19.5 7 18 10'),
    path('M5.5 12.5L18.5 12.5'),
  ],
  urn: (p) => [
    path(
      'M8.5 8L15.5 8C15.5 9.5 18.5 10 18.5 12.5C18.5 15.5 16 17.5 14 18.5L10 18.5C8 17.5 5.5 15.5 5.5 12.5C5.5 10 8.5 9.5 8.5 8Z',
    ),
    path('M8.5 8C8.5 6 10 4.7 12 4.7S15.5 6 15.5 8Z'),
    dot(12, 3),
    poly(
      [
        [10, 18.5],
        [14, 18.5],
        [16, 21.5],
        [8, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bust-sculpture': P(3, ['muse'], swing(0, [12, 12], 7)),
  'torso-sculpture': P(4, ['turn'], swing([0, 1, 2], [12, 18], 5)),
  'statue-head': P(4, ['ponder'], swing([0, 1, 2], [11.5, 18], 6)),
  'relief-carving': P(3, ['carve'], press(1, [12, 18], 1)),
  'stone-tablet': P(2, ['decree'], press(ALL, [12, 21], 1.2)),
  'rosetta-stone': P(4, ['decode'], pop(2, [12, 12.5], 0.15)),
  'cuneiform-tablet': P(5, ['inscribe'], ...stagger([1, 2, 3], { x: 0, y: 0.8 })),
  'papyrus-roll': P(3, ['unroll'], press([1, 2], [7.82, 12], 1.2)),
  'greek-vase': P(4, ['admire'], swing(ALL, [12, 21], 4)),
  urn: withStates(P(4, ['lid', 'open'], lift([1, 2], [12, 8], 1.2), on([1, 2], ramp(2, { x: 3.5, y: -1 }))), ['open']),
}
