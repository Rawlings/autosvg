// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wire-stripper': 'tools',
  'cable-cutter': 'tools',
  'crimping-tool': 'tools',
  'lineman-pliers': 'tools',
  'needle-nose-pliers': 'tools',
  'voltage-tester': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'wire-stripper': (p) => [
    path('M7.5 12L7.5 4C7.5 3.4 7.9 3 8.5 3L15.5 3C16.1 3 16.5 3.4 16.5 4L16.5 12Z'),
    path('M12 3L12 5'),
    round(12, 6.5, 1.5, p),
    round(12, 9.5, 1.5, p),
    round(12, 14.5, 2, p),
    path('M10.59 15.91C9.5 18.5 6 18 6.5 21.5'),
    path('M13.41 15.91C14.5 18.5 18 18 17.5 21.5'),
  ],
  'cable-cutter': (p) => [
    path('M11 13.5C5.5 11.5 5 5 10 2.5C8.5 6 9 9 12 10'),
    path('M13 13.5C18.5 11.5 19 5 14 2.5C15.5 6 15 9 12 10'),
    round(12, 14.5, 1.5, p),
    path('M11.17 15.75C10 18 7.5 18.5 7.5 21.5'),
    path('M12.83 15.75C14 18 16.5 18.5 16.5 21.5'),
  ],
  'crimping-tool': (p) => [
    rect(7, 2.5, 10, 9, R(2, p, 4.5)),
    path('M9.5 7L10.8 5L13.2 5L14.5 7L13.2 9L10.8 9Z'),
    round(12, 13.5, 2, p),
    path('M10.59 14.91C9.5 17.5 7 18.5 7.5 21.5'),
    path('M13.41 14.91C14.5 17.5 17 18.5 16.5 21.5'),
  ],
  'lineman-pliers': (p) => [
    path('M8 12.5C6 9.5 6 5 8.5 3L15.5 3C18 5 18 9.5 16 12.5Z'),
    path('M12 3L12 9'),
    round(12, 14.5, 2, p),
    path('M10.59 15.91C9.5 18.5 6 18 6.5 21.5'),
    path('M13.41 15.91C14.5 18.5 18 18 17.5 21.5'),
  ],
  'needle-nose-pliers': (p) => [
    path('M8 12.5L10 2.5L10.5 2.5L10.5 12.5Z'),
    path('M16 12.5L14 2.5L13.5 2.5L13.5 12.5Z'),
    round(12, 14.5, 2, p),
    path('M10.59 15.91C9.5 18.5 6 18 6.5 21.5'),
    path('M13.41 15.91C14.5 18.5 18 18 17.5 21.5'),
  ],
  'voltage-tester': (p) => [
    rect(9, 9, 6, 12.5, R(2.5, p, 3)),
    poly(
      [
        [10, 9],
        [11.3, 3],
        [12.7, 3],
        [14, 9],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    dot(12, 13),
    path('M7.5 7C6 5.5 6 3.5 7.5 2.5'),
    path('M16.5 7C18 5.5 18 3.5 16.5 2.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wire-stripper': P(7, ['squeeze'], swing(5, [12, 14.5], -8), swing(6, [12, 14.5], 8)),
  'cable-cutter': P(5, ['snip'], swing([0, 3], [12, 14.5], 8), swing([1, 4], [12, 14.5], -8)),
  'crimping-tool': P(5, ['squeeze'], swing(3, [12, 13.5], -8), swing(4, [12, 13.5], 8)),
  'lineman-pliers': P(5, ['squeeze'], swing(3, [12, 14.5], -8), swing(4, [12, 14.5], 8)),
  'needle-nose-pliers': P(5, ['squeeze'], swing([0, 4], [12, 14.5], 5), swing([1, 3], [12, 14.5], -5)),
  'voltage-tester': P(5, ['flicker'], flicker([3, 4], [12, 4.75])),
}
