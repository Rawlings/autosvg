// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'embassy-building': 'buildings',
  'town-hall-clock': 'buildings',
  'border-gate': 'buildings',
  'prison-building': 'buildings',
  'post-office': 'buildings',
  'fire-station': 'buildings',
  'police-station': 'buildings',
  'ministry-columns': 'buildings',
  'monument-column': 'buildings',
  'triumphal-arch': 'buildings',
  'war-free-memorial-plaque': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'embassy-building': (p) => [
    rect(4, 11, 16, 10, R(1.5, p, 5)),
    path('M12 11L12 3.42'),
    path('M12 3.5C14 2.5 15.5 4.5 18 3.5L18 7.5C15.5 8.5 14 6.5 12 7.5'),
    pline(
      [
        [10, 21],
        [10, 16],
        [14, 16],
        [14, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'town-hall-clock': (p) => [
    pline(
      [
        [7.5, 21],
        [7.5, 8.5],
        [12, 3],
        [16.5, 8.5],
        [16.5, 21],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    round(12, 11, 2, p),
    pline(
      [
        [7.5, 13.5],
        [3.5, 13.5],
        [3.5, 21],
        [20.5, 21],
        [20.5, 13.5],
        [16.5, 13.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10.5, 21],
        [10.5, 17.5],
        [13.5, 17.5],
        [13.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'border-gate': (p) => [
    pline(
      [
        [2.5, 19],
        [2.5, 5],
        [8.5, 5],
        [8.5, 19],
      ],
      [0, 1, 1, 0],
      p,
    ),
    rect(8.5, 10, 13, 3.5, R(1, p, 1.75)),
    path('M12.5 13.5L14.5 10'),
    path('M16.5 13.5L18.5 10'),
    path('M19.5 13.5L19.5 19'),
    path('M2.5 19L21.5 19'),
  ],
  'prison-building': (p) => [
    poly(
      [
        [3, 21],
        [3, 4],
        [8, 4],
        [8, 8],
        [16, 8],
        [16, 4],
        [21, 4],
        [21, 21],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(8, 11.5, 8, 6.5, 0),
    path('M10.7 11.5L10.7 18'),
    path('M13.3 11.5L13.3 18'),
  ],
  'post-office': (p) => [
    pline(
      [
        [3.5, 21],
        [3.5, 9],
        [12, 3],
        [20.5, 9],
        [20.5, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    rect(7.5, 11.5, 9, 6.5, R(1, p, 3.25)),
    pline(
      [
        [7.61, 12.05],
        [12, 15.5],
        [16.39, 12.05],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M3.5 21L20.5 21'),
  ],
  'fire-station': (p) => [
    pline(
      [
        [3, 21],
        [3, 9],
        [12, 3],
        [21, 9],
        [21, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path(
      'M12 6.5C12.5 8 14.5 8.8 14.5 10.5A2.5 2.5 0 0 1 9.5 10.5C9.5 9.5 10 8.9 10.5 8.5C10.7 9.2 11.1 9.5 11.5 9.5C11.5 8.5 11.2 7.5 12 6.5Z',
    ),
    pline(
      [
        [6.5, 21],
        [6.5, 15.5],
        [17.5, 15.5],
        [17.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 18.2L17.5 18.2'),
  ],
  'police-station': (p) => [
    pline(
      [
        [3.5, 21],
        [3.5, 9],
        [12, 3],
        [20.5, 9],
        [20.5, 21],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M12 9L16 10.5L16 13C16 15.2 14.3 16.7 12 17.5C9.7 16.7 8 15.2 8 13L8 10.5Z'),
    path('M3.5 21L20.5 21'),
  ],
  'ministry-columns': (p) => [
    rect(3, 8, 18, 3.5, R(1, p, 1.75)),
    path('M6 11.5L6 18'),
    path('M10 11.5L10 18'),
    path('M14 11.5L14 18'),
    path('M18 11.5L18 18'),
    path('M3 21L21 21'),
    pline(
      [
        [12, 8],
        [12, 3],
        [17, 3],
        [17, 5.5],
        [12, 5.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
  ],
  'monument-column': (p) => [
    round(12, 5, 2, p),
    rect(9, 7, 6, 2.5, R(0.5, p, 1.25)),
    path('M10.5 9.5L10.5 17'),
    path('M13.5 9.5L13.5 17'),
    rect(7, 17, 10, 4, R(1, p, 2)),
    path('M3.5 21L20.5 21'),
  ],
  'triumphal-arch': (p) => [
    rect(3, 3, 18, 4, R(1, p, 2)),
    path('M4 7L4 21L8.5 21L8.5 15A3.5 3.5 0 0 1 15.5 15L15.5 21L20 21L20 7'),
    path('M2.5 21L4 21'),
  ],
  'war-free-memorial-plaque': (p) => [
    rect(3.5, 3, 17, 18, R(2.5, p, 8.5)),
    round(12, 10, 4.5, p),
    path('M12 5.5L12 14.5M12 10L8.8 13.2M12 10L15.2 13.2'),
    path('M8 17.75L16 17.75'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'embassy-building': P(4, ['wave'], swing(2, [12, 5.5], 6)),
  'town-hall-clock': P(4, ['pulse'], pop(1, [12, 11], 0.12)),
  'border-gate': withStates(
    P(
      6,
      ['rattle', 'open'],
      swing([1, 2, 3], [8.5, 11.75], 5),
      on([1, 2, 3], [8.5, 11.75], ramp(2, { r: -40 })),
      on(4, ramp(2, { a: -1 })),
    ),
    ['open'],
  ),
  'prison-building': P(4, ['rattle'], rattle([2, 3], [12, 14.75], 0.8)),
  'post-office': P(4, ['pop'], pop([1, 2], [12, 14.75], 0.12)),
  'fire-station': P(4, ['flicker'], flicker(1, [12, 13])),
  'police-station': P(3, ['pop'], pop(1, [12, 13.25], 0.12)),
  'ministry-columns': P(7, ['wave'], swing(5, [12, 8], 5)),
  'monument-column': P(6, ['pop'], pop(0, [12, 5], 0.15)),
  'triumphal-arch': P(3, ['press'], press(0, [12, 5], 0.8)),
  'war-free-memorial-plaque': P(4, ['pulse'], pop([1, 2], [12, 10], 0.1)),
}
