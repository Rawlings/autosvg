// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'measuring-wheel': 'science',
  'ground-radar': 'science',
  'gold-pan': 'science',
  stalactite: 'science',
  stalagmite: 'science',
  'cave-entrance': 'science',
  mesa: 'science',
}

export const recipes: Record<string, Recipe> = {
  'measuring-wheel': (p) => [
    round(8, 16, 5.5, p),
    dot(8, 16),
    pline(
      [
        [8.35, 16.35],
        [17, 3.5],
        [21, 3.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    poly(
      [
        [12.7, 5.27],
        [17.15, 8.5],
        [14.8, 11.73],
        [10.35, 8.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'ground-radar': (p) => [
    rect(3.5, 6, 12, 5, R(1.5, p, 2.5)),
    pline(
      [
        [15.5, 7.5],
        [17.5, 3],
        [20.5, 3],
      ],
      [0, 1, 0],
      p,
    ),
    round(6, 13, 2, p),
    round(13, 13, 2, p),
    path('M6.5 17.5C8.3 18.8 10.7 18.8 12.5 17.5'),
    path('M4 19.5C7.2 21.2 11.8 21.2 15 19.5'),
  ],
  'gold-pan': () => [
    path('M2.5 13.5C2.5 11.5 6.8 10 12 10S21.5 11.5 21.5 13.5S17.2 17 12 17S2.5 15.5 2.5 13.5Z'),
    path('M2.5 13.5C3.5 17 5.5 20.5 12 20.5S20.5 17 21.5 13.5'),
    dot(8.5, 13.5),
    dot(12, 14),
    dot(15, 13),
    path(
      'M17 2.5C17.4 4.7 18.3 5.6 20.5 6C18.3 6.4 17.4 7.3 17 9.5C16.6 7.3 15.7 6.4 13.5 6C15.7 5.6 16.6 4.7 17 2.5Z',
    ),
  ],
  stalactite: () => [
    path(
      'M3 3.5L21 3.5C19 5 18.5 8.5 18 11C17.5 8.5 17 6.5 15.5 6.5S13.5 12 12.5 17C11.5 12 11 6.5 9.5 6.5S7 9.5 6.5 12.5C6 9.5 5 5 3 3.5Z',
    ),
    dot(12.5, 20.5),
  ],
  stalagmite: () => [
    path(
      'M3 20.5L21 20.5C19 19 18.5 15.5 18 13C17.5 15.5 17 17.5 15.5 17.5S13.5 12 12.5 7C11.5 12 11 17.5 9.5 17.5S7 14.5 6.5 11.5C6 14.5 5 19 3 20.5Z',
    ),
    dot(12.5, 3.5),
  ],
  'cave-entrance': () => [
    path('M2.5 19.5C3 13.5 5 6.5 9 5C11 4.2 12 5.5 13.5 5.5S16 4 18 5.5C20.5 7.5 21.5 13.5 21.5 19.5'),
    path('M7 19.5C7 13.5 8.5 10.5 12 10.5S17 13.5 17 19.5'),
    path('M2.5 19.5L21.5 19.5'),
  ],
  mesa: (p) => [
    path('M2.5 20.5C5 20 6 18.5 6.5 16L8 9.5L16 9.5L17.5 16C18 18.5 19 20 21.5 20.5Z'),
    path('M7.1 13.5L16.9 13.5'),
    round(19.5, 6, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'measuring-wheel': P(
    4,
    ['rattle'],
    on([0, 1], [8, 16], wave(1, { n: 1, r: 30 })),
    on([2, 3], [8, 16], pulse(1, { t: 0.2, w: 0.8, x: 0, y: -1 })),
  ),
  'ground-radar': P(6, ['lift'], ...stagger([4, 5], { x: 0, y: 1 })),
  'gold-pan': P(6, ['swing'], swing([0, 1, 2, 3, 4], [12, 15.25], 8)),
  stalactite: P(2, ['lift'], lift(1, [12.5, 20.5], 1)),
  stalagmite: P(2, ['lift'], lift(1, [12.5, 3.5], 1.2)),
  'cave-entrance': P(3, ['pop'], pop(1, [12, 19.5], 0.08)),
  mesa: P(3, ['lift'], lift(2, [19.5, 6], 1)),
}
