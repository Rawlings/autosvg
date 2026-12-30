// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'earthquake-crack': 'weather',
  'volcanic-ash': 'weather',
  'uv-index-sun': 'weather',
  'smog-city': 'weather',
  'snow-drift': 'weather',
  'tide-gauge': 'weather',
  'sea-ice': 'weather',
  'storm-glass': 'weather',
  'umbrella-rain': 'weather',
}

export const recipes: Record<string, Recipe> = {
  'earthquake-crack': (p) => [
    poly(
      [
        [2.5, 11],
        [10, 11],
        [8, 14.5],
        [11, 17],
        [9, 21],
        [2.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13.5, 11],
        [21.5, 11],
        [21.5, 21],
        [12.5, 21],
        [14.5, 17],
        [11.5, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [5, 7.5],
        [7, 4],
        [9, 7.5],
        [11, 3],
        [13, 7.5],
        [15, 4],
        [17, 7.5],
        [19, 6],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
  ],
  'volcanic-ash': () => [
    path('M2.5 21L8.5 13L15.5 13L21.5 21Z'),
    path(
      'M10 10C7.5 10.5 5.5 9 6 7C6.5 5.5 8 5.5 9 5.5C9 3.5 11 2.5 13 3.5C15 2.5 17.5 3.5 17 5.5C19 6 19 9.5 16.5 9.5C15.5 10.5 13.5 10.5 12.5 9.5C12 10 11 10.5 10 10Z',
    ),
    dot(4, 12),
    dot(20, 12.5),
    dot(19, 16),
  ],
  'uv-index-sun': (p) => [
    path('M8 10C8 7.8 9.8 6.5 12 6.5S16 7.8 16 10'),
    path('M12 2.5L12 4'),
    path('M4.5 10L6 10'),
    path('M18 10L19.5 10'),
    path('M6 4.5L7.5 6'),
    path('M18 4.5L16.5 6'),
    path('M6 13.5L6 18C6 21.5 11 21.5 11 18L11 13.5'),
    pline(
      [
        [13, 13.5],
        [15.5, 21],
        [18, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'smog-city': (p) => [
    pline(
      [
        [3, 21],
        [3, 13],
        [8, 13],
        [8, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [8, 21],
        [8, 9],
        [15, 9],
        [15, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15, 21],
        [15, 15],
        [21, 15],
        [21, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M3 21L21 21'),
    path('M4 5C6 3.5 8 3.5 10 5S14 6.5 16 5S18.5 3.5 20 4.5'),
  ],
  'snow-drift': () => [
    path('M2.5 21C4.5 15.5 8 12.5 12 13.5C14.5 14 16 15.5 16.5 17C18 16 20.5 17.5 21.5 21Z'),
    path('M16.5 17C15.5 18 14 18.5 12 18.5'),
    path('M7 3L7 8M4.8 4.25L9.2 6.75M9.2 4.25L4.8 6.75'),
    path('M17 6.5L17 11.5M14.8 7.75L19.2 10.25M19.2 7.75L14.8 10.25'),
    dot(12.5, 3.5),
  ],
  'tide-gauge': (p) => [
    rect(9.5, 2.5, 5, 19, R(1, p, 2.5)),
    path('M9.5 6L12 6'),
    path('M9.5 9.5L12 9.5'),
    path('M9.5 13L12 13'),
    path('M2.5 17C4 15.5 5.5 15.5 7 17S8.5 18 9.5 17.5'),
    path('M14.5 17.5C15.5 18 16 18.5 17 18.5S19.5 15.5 21.5 17'),
  ],
  'sea-ice': (p) => [
    poly(
      [
        [5, 13],
        [8, 6],
        [10.5, 8.5],
        [13.5, 3],
        [19, 13],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M2.5 13L21.5 13'),
    pline(
      [
        [6, 13],
        [7.5, 18],
        [12, 21],
        [16.5, 17.5],
        [17.5, 13],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
  ],
  'storm-glass': (p) => [
    path('M8.5 18.5L8.5 6C8.5 1.5 15.5 1.5 15.5 6L15.5 18.5'),
    rect(6, 18.5, 12, 3, R(1, p, 1.5)),
    path('M12 18.5L12 9M10 12L12 14L14 12'),
    path('M8.5 16.5L10.5 18.5'),
    path('M15.5 16.5L13.5 18.5'),
  ],
  'umbrella-rain': () => [
    path('M4 14C4 9.5 7.5 7 12 7S20 9.5 20 14C18 12.7 16.5 12.7 14.7 14C13 12.7 11 12.7 9.3 14C7.5 12.7 6 12.7 4 14Z'),
    path('M12 13.02L12 19C12 21.6 8 21.6 8 19'),
    path('M6 3L5 5'),
    path('M12.5 2.5L11.5 4.5'),
    path('M19 3L18 5'),
    path('M20 17L19 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'earthquake-crack': P(3, ['rattle'], rattle(ALL, [12, 12.36], 1)),
  'volcanic-ash': P(5, ['rise'], lift(1, [12.18, 6.68], 1), ...stagger([2, 3, 4], { x: 0, y: 1 })),
  'uv-index-sun': P(8, ['pop'], pop([0, 1, 2, 3], [12, 10], 0.1)),
  'smog-city': P(5, ['drift'], lift(4, [12, 4.96], 1)),
  'snow-drift': P(5, ['drift'], ...stagger([2, 3, 4], { x: 0.5, y: 1.5 })),
  'tide-gauge': P(6, ['surge'], lift([4, 5], [12, 17.19], 1)),
  'sea-ice': P(3, ['bob'], lift([0, 2], [11.91, 12.43], 1)),
  'storm-glass': P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  'umbrella-rain': P(6, ['drip'], lift([2, 3, 4, 5], [12.5, 10.75], 1)),
}
