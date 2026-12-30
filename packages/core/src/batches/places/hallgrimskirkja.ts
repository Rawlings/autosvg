// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  hallgrimskirkja: 'places',
  'turning-torso': 'places',
  'chain-bridge': 'places',
  'great-pyramid': 'places',
  sphinx: 'places',
  'abu-simbel': 'places',
  'petra-treasury': 'places',
  'dome-of-rock': 'places',
  'western-wall': 'places',
  'burj-tower': 'places',
}

export const recipes: Record<string, Recipe> = {
  hallgrimskirkja: () => [
    path(
      'M2.5 21L4.5 20L4.5 18L6.5 18L6.5 15L8.5 15L8.5 12L10 12L10 5L12 2.5L14 5L14 12L15.5 12L15.5 15L17.5 15L17.5 18L19.5 18L19.5 20L21.5 21Z',
    ),
    path('M10.5 21L10.5 17.5C10.5 16.7 11.1 15.9 12 15.5C12.9 15.9 13.5 16.7 13.5 17.5L13.5 21'),
    path('M12 7v5'),
  ],
  'turning-torso': () => [
    path('M8 21C8 18 10 17 10 15S7.5 11 8 8S10.5 4.5 10 2.5L16 2.5C16.5 4.5 14 5 14 8S16.5 12 16 15S14 18 14 21Z'),
    path('M9.39 16.94L15.85 15.72M10 12.5L15 14M8.5 9.5L14 8M10 5.5L15.12 4.96'),
    path('M5 21L19 21'),
  ],
  'chain-bridge': () => [
    path('M5 17.78L5 4.5L9 4.5L9 17.5M15 17.5L15 4.5L19 4.5L19 17.5'),
    path('M5 4.5L9 4.5M14.5 4.5L19 4.5'),
    path('M2 11.5C3.5 10 4.5 7.5 5 5.5M9 5.5C9.8 9.5 14.2 9.5 15 5.5M19 5.5C19.5 7.5 20.5 10 22 11.5'),
    path('M2 13.5L22 13.5'),
    path('M2 18.5C3.7 17.5 5.3 17.5 7 18.5S10.3 19.5 12 18.5S15.3 17.5 17 18.5S20.3 19.5 22 18.5'),
  ],
  'great-pyramid': (p) => [
    poly(
      [
        [2, 20],
        [12, 4],
        [22, 20],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M8 10.4L16 10.4M5.5 14.4L18.5 14.4M12 4L12 10.4M9.5 10.4L9.5 14.4M15 14.4L15 20M9 14.4L9 20'),
  ],
  sphinx: () => [
    path('M5 8.5C5 5.5 6.5 3.5 9 3.5S13 5.5 13 8.5L14.5 12.5L10.5 12.5L10.5 10L7.5 10L7.5 12.5L3.5 12.5Z'),
    path('M10.5 12.5L10.5 15.5L18 15.5C20 15.5 21.5 17 21.5 19.5L3 19.5L3 16L10.5 16'),
    path('M7.5 12.5L7.5 16M14 19.5C14 17 15.5 15.5 18 15.5'),
    path('M2 21L22 21'),
  ],
  'abu-simbel': (p) => [
    poly(
      [
        [2, 20.5],
        [4.5, 3.5],
        [19.5, 3.5],
        [22, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(8, 9, 2, p),
    round(16, 9, 2, p),
    path('M6 20.5L6 13.5A2 2 0 0 1 10 13.5L10 20.5M14 20.5L14 13.5A2 2 0 0 1 18 13.5L18 20.5'),
    path('M11 20.5L11 14.5L13 14.5L13 20.5'),
  ],
  'petra-treasury': () => [
    path('M3 21L3 5L6 2.5L9 3.5L12 2L16 3L21 5.5L21 21'),
    path('M7 13L17 13M7 13L7 21M10 13L10 21M14 13L14 21M17 13L17 21'),
    path('M10 10V8l2-2 2 2v2z'),
    path('M6 13L8 9.5L10 9.5M18 12L16 9.5L14 9.5'),
    path('M3 21L21 21'),
  ],
  'dome-of-rock': (p) => [
    path('M7 10C7 6 9 4 12 3.5C15 4 17 6 17 10Z'),
    path('M12 3.5L12 2'),
    rect(7.5, 10, 9, 3, R(0.5, p, 1.5)),
    path('M3 21v-8h18v8'),
    path(
      'M6.5 21L6.5 17.5A1.5 1.5 0 0 1 9.5 17.5L9.5 21M10.5 21L10.5 17A1.5 1.5 0 0 1 13.5 17L13.5 21M14.5 21L14.5 17.5A1.5 1.5 0 0 1 17.5 17.5L17.5 21',
    ),
    path('M3 21L21 21'),
  ],
  'western-wall': (p) => [
    rect(3, 6, 18, 15, R(0.5, p, 7.5)),
    path('M3 11h18M3 16h18'),
    path('M9 6v5M15 6v5M6 11v5M12 11v5M18 11v5M9 16v5M15 16v5'),
    path('M7 6C7 4.5 6 3.5 4.5 3.5M7 6C7 4 8 3 9.5 3M17 6C17 4.5 18 3.5 19.5 3.5'),
  ],
  'burj-tower': () => [
    path('M12 2v4'),
    path('M10.5 21L10.5 9L12 6L13.5 9L13.5 21'),
    path('M10.5 12L9 12L9 21M13.5 14L15 14L15 21M9 16L7.5 16L7.5 21M15 18L16.5 18L16.5 21'),
    path('M4 21L20 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  hallgrimskirkja: P(3, ['lift'], lift(ALL, [12, 21], 1)),
  'turning-torso': P(3, ['swing'], swing([0, 1], [12, 21], 4)),
  'chain-bridge': P(5, ['bob'], on(4, [12, 18.5], wave(1, { n: 2, x: 1 }))),
  'great-pyramid': P(2, ['pop'], pop(ALL, [12, 20], 0.08)),
  sphinx: P(4, ['lift'], lift(0, [9, 12.5], 1)),
  'abu-simbel': P(5, ['lift'], lift([1, 2], [12, 11], 0.8)),
  'petra-treasury': P(5, ['pop'], pop(2, [12, 10], 0.12)),
  'dome-of-rock': P(6, ['pop'], pop([0, 1], [12, 10], 0.1)),
  'western-wall': P(4, ['swing'], swing(3, [12, 6], 6)),
  'burj-tower': P(4, ['lift'], lift(0, [12, 6], 1)),
}
