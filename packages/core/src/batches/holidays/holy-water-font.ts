// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'holy-water-font': 'holidays',
  pulpit: 'holidays',
  altar: 'holidays',
  'baptismal-font': 'holidays',
  'bishop-miter': 'holidays',
  crozier: 'holidays',
  monstrance: 'holidays',
  'church-bell': 'holidays',
  steeple: 'holidays',
  chapel: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  'holy-water-font': () => [
    path('M8 11.5L8 7A4 4.5 0 0 1 16 7L16 11.5'),
    path('M3.5 11.5L20.5 11.5C20.5 15.9 16.7 19 12 19S3.5 15.9 3.5 11.5Z'),
    path('M12 5L12 11.5'),
    path('M10 7.5L14 7.5'),
    path('M10 18.8C10 20.3 10.9 21.5 12 21.5S14 20.3 14 18.8'),
  ],
  pulpit: (p) => [
    rect(3.5, 4.5, 17, 3.5, R(1, p, 1.75)),
    poly(
      [
        [5.5, 8],
        [18.5, 8],
        [16.5, 20.5],
        [7.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4.5 20.5L19.5 20.5'),
    path('M12 11L12 17'),
    path('M9.5 13L14.5 13'),
  ],
  altar: (p) => [
    path('M12 3.5L12 13M9.5 6.5L14.5 6.5'),
    path('M5.5 9.5L5.5 13M18.5 9.5L18.5 13'),
    dot(5.5, 7),
    dot(18.5, 7),
    rect(2.5, 13, 19, 8, R(1, p, 4)),
    path('M9 13L9 18.5L12 17L15 18.5L15 13'),
  ],
  'baptismal-font': () => [
    path('M3.5 10.5L20.5 10.5C20.5 14.2 16.7 16.5 12 16.5S3.5 14.2 3.5 10.5Z'),
    path('M10.5 16.5L9 21.5L15 21.5L13.5 16.5'),
    path('M6.5 21.5L17.5 21.5'),
    path('M12 2.5C13.3 4.2 14 5.2 14 5.9A2 2 0 0 1 10 5.9C10 5.2 10.7 4.2 12 2.5Z'),
  ],
  'bishop-miter': () => [
    path('M6 21L6 11C6 7 9 4.5 12 2.5C15 4.5 18 7 18 11L18 21Z'),
    path('M6 17L18 17'),
    path('M12 7.5L12 14'),
    path('M9.5 10L14.5 10'),
  ],
  crozier: (p) => [
    path('M8 11L8 8A5.25 5.25 0 0 1 18.5 8A3.75 3.75 0 0 1 11 8A2 2 0 0 1 15 8'),
    rect(6.5, 11, 3, 3, R(1, p, 1.5)),
    path('M8 14L8 21.5'),
  ],
  monstrance: (p) => [
    round(12, 10, 3, p),
    path(
      'M12 7L12 2.5M10.3 4L13.7 4M9 10L4.5 10M15 10L19.5 10M9.9 7.9L7 5M14.1 7.9L17 5M9.9 12.1L7 15M14.1 12.1L17 15',
    ),
    path('M12 13L12 19'),
    path('M7.5 21.5C7.5 19.7 9.5 19 12 19S16.5 19.7 16.5 21.5Z'),
  ],
  'church-bell': (p) => [
    rect(4, 3.5, 16, 3.5, R(1, p, 1.75)),
    path('M4.5 19C6.7 17.6 7 15.5 7 12.5A5 5.5 0 0 1 17 12.5C17 15.5 17.3 17.6 19.5 19Z'),
    path('M10 19A2 2 0 0 0 14 19'),
  ],
  steeple: (p) => [
    path('M12 2.5L12 6.5'),
    path('M10.3 4L13.7 4'),
    path('M7 13L12 6.5L17 13Z'),
    pline(
      [
        [8, 13],
        [8, 21.5],
        [16, 21.5],
        [16, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M10.5 19L10.5 16.8C10.5 16 11.2 15.3 12 15.3S13.5 16 13.5 16.8L13.5 19Z'),
  ],
  chapel: (p) => [
    path('M5 21v-9L12 7l7 5v9'),
    path('M3 21L21 21'),
    path('M12 2.5L12 7'),
    path('M10 4.3L14 4.3'),
    path('M10 21L10 17.5C10 16.4 10.9 15.5 12 15.5S14 16.4 14 17.5L14 21'),
    round(12, 12, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'holy-water-font': P(5, ['pop'], pop([2, 3], [12, 8.25], 0.15)),
  pulpit: P(5, ['press'], press(ALL, [12, 20.5], 0.8)),
  altar: P(6, ['flicker'], flicker([2, 3], [12, 7.5])),
  'baptismal-font': P(4, ['lift'], lift(3, [12, 7.9], 1)),
  'bishop-miter': P(4, ['lift'], lift(ALL, [12, 21], 1)),
  crozier: P(3, ['swing'], swing(ALL, [8, 21.5], 6)),
  monstrance: P(4, ['pop'], pop([0, 1], [12, 10], 0.1)),
  'church-bell': P(3, ['swing'], swing([1, 2], [12, 7], 10)),
  steeple: P(5, ['pop'], pop([0, 1], [12, 4.5], 0.15)),
  chapel: P(6, ['pop'], pop([2, 3], [12, 7], 0.12)),
}
