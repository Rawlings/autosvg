// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'heart-cut-gem': 'design',
  'marquise-cut-gem': 'design',
  'raw-crystal': 'design',
  'pearl-in-shell': 'design',
}

export const recipes: Record<string, Recipe> = {
  'heart-cut-gem': () => [
    path(
      'M12 21C7 18 3 13.5 3 9C3 6 5.2 3.8 7.8 3.8C9.8 3.8 11.3 5 12 6.8C12.7 5 14.2 3.8 16.2 3.8C18.8 3.8 21 6 21 9C21 13.5 17 18 12 21Z',
    ),
    path('M8.5 9L12 10.5L15.5 9L15 13.5L12 15.5L9 13.5Z'),
    path('M12 6.8L12 10.5M12 15.5L12 21M8.5 9L4.68 5.03M15.5 9L19.32 5.03M9 13.5L5.13 14.91M15 13.5L18.87 14.91'),
  ],
  'marquise-cut-gem': () => [
    path('M12 2.5C16 5.5 18 9 18 12S16 18.5 12 21.5C8 18.5 6 15 6 12S8 5.5 12 2.5Z'),
    path('M12 7L14.5 10L14.5 14L12 17L9.5 14L9.5 10Z'),
    path('M12 2.5V7M12 17V21.5M14.5 10L17 8M14.5 14L17 16M9.5 10L7 8M9.5 14L7 16'),
  ],
  'raw-crystal': (p) => [
    poly(
      [
        [9, 20.5],
        [9, 7],
        [12, 2.5],
        [15, 7],
        [15, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 13],
        [5.5, 10],
        [3.5, 12],
        [5.5, 20.5],
        [9, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 14.5],
        [18.5, 11.5],
        [20.5, 13.5],
        [19, 20.5],
        [15, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 7.5V16'),
    path('M3 20.5L21 20.5'),
  ],
  'pearl-in-shell': (p) => [
    path('M4.5 14.5C1.5 10 3 6 6.5 6.5C6.5 3.5 10 2 12 4C14 2 17.5 3.5 17.5 6.5C21 6 22.5 10 19.5 14.5'),
    path('M3 14.5H21C19.5 19 16 21.5 12 21.5S4.5 19 3 14.5Z'),
    round(12, 11.5, 3, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'heart-cut-gem': P(3, ['pulse'], pop(ALL, [12, 12.4], 0.1)),
  'marquise-cut-gem': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'raw-crystal': P(5, ['pop'], pop(ALL, [12, 20.5], 0.1)),
  'pearl-in-shell': P(3, ['open'], lift(0, [12, 8.79], 1)),
}
