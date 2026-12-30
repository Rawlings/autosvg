// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, rattle, withStates } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tagine: 'tools',
  'mezze-tray': 'tools',
  hookah: 'tools',
  skewer: 'tools',
}

export const recipes: Record<string, Recipe> = {
  tagine: (p) => [
    path('M5 15.5C9 13.5 10 9 10.5 6.5L13.5 6.5C14 9 15 13.5 19 15.5Z'),
    round(12, 5, 1.5, p),
    path('M2.5 15.5L21.5 15.5C21 19 18.5 21 15.5 21L8.5 21C5.5 21 3 19 2.5 15.5Z'),
  ],
  'mezze-tray': () => [
    path('M2.5 15.5C2.5 17.5 4 18.5 6 18.5L18 18.5C20 18.5 21.5 17.5 21.5 15.5'),
    path('M3 11.5L11 11.5C11 14 9.2 15.5 7 15.5S3 14 3 11.5Z'),
    path('M13 11.5L21 11.5C21 14 19.2 15.5 17 15.5S13 14 13 11.5Z'),
    path('M4.5 11.5C4.5 6.5 9.5 6.5 9.5 11.5'),
    path('M15 11.5L18.5 5'),
  ],
  hookah: () => [
    path(
      'M9 6.5L9 11.5C6 12.5 4.5 14.8 4.5 17C4.5 19 5.5 20.5 7 21.5L14 21.5C15.5 20.5 16.5 19 16.5 17C16.5 14.8 15 12.5 12 11.5L12 6.5',
    ),
    path('M6.5 6.5L14.5 6.5'),
    path('M8 2.5L13 2.5L12 6.5L9 6.5Z'),
    path('M16.5 17C19.5 17 20 15 20 13L20 7.5'),
    path('M20 7.5L20 4'),
  ],
  skewer: (p) => [
    path('M3 21L6.23 17.77'),
    path('M17.77 6.23L21 3'),
    poly(
      [
        [8, 12.46],
        [11.54, 16],
        [8, 19.54],
        [4.46, 16],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 8.46],
        [15.54, 12],
        [12, 15.54],
        [8.46, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16, 4.46],
        [19.54, 8],
        [16, 11.54],
        [12.46, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tagine: withStates(P(3, ['lift', 'open'], lift([0, 1], [12, 15.5], 1.5), on([0, 1], ramp(2, { x: 0, y: -2 }))), [
    'open',
  ]),
  'mezze-tray': P(5, ['lift'], lift([3, 4], [11.5, 11.5], 1)),
  hookah: P(5, ['boil'], rattle(4, [20, 7.5], 0.8)),
  skewer: P(5, ['turn'], rattle(ALL, [12, 12], 1)),
}
