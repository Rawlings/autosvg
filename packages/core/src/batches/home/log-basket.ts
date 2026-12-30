// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'log-basket': 'home',
  'fire-screen': 'home',
  'fire-poker': 'home',
  'log-stack': 'home',
  'wicker-basket': 'home',
  'storage-box': 'home',
  'storage-bin': 'home',
  'lidded-jar': 'home',
  'curtain-rod': 'home',
  'curtain-tieback': 'home',
}

export const recipes: Record<string, Recipe> = {
  'log-basket': () => [
    path('M3.5 13L20.5 13L18.5 21L5.5 21Z'),
    path('M5 13L5 6C5 4 9.5 4 9.5 6S5 8 5 6M9.5 6L9.5 13'),
    path('M14.5 13L14.5 6C14.5 4 19 4 19 6S14.5 8 14.2 6M19 6L19 13'),
    path('M9.8 13L9.8 4.5C9.8 2.5 14.2 2.5 14.2 4.5S9.8 6.5 9.14 4.5M14.2 4.5L14.2 13'),
    path('M4.52 17L19.48 17'),
  ],
  'fire-screen': () => [
    path('M7 20V6c0-3 10-3 10 0v14'),
    path('M7 8L2.5 10L2.5 20M17 8L21.5 10L21.5 20'),
    path('M10 9L10 17'),
    path('M14 9L14 17'),
    path('M7 20h10'),
  ],
  'fire-poker': (p) => [round(10, 5, 2.5, p), path('M10 7.5L10 21.5'), path('M10 17.5C14 17.5 15.5 16 15.5 13')],
  'log-stack': (p) => [
    path('M6 3.5L18 3.5C19.5 3.5 20.7 4.7 20.7 6.25S19.5 9 18 9L6 9C4.5 9 3.3 7.8 3.3 6.25S4.5 3.5 6 3.5Z'),
    round(6, 6.5, 3, p),
    path('M6 9L18 9C19.5 9 20.7 10.2 20.7 11.75S19.5 14.5 18 14.5L6 14.5C4.5 14.5 3.3 13.3 3.3 11.75S4.5 9 6 9Z'),
    round(6, 12, 3, p),
    path(
      'M6 14.5L18 14.5C19.5 14.5 20.7 15.7 20.7 17.25S19.5 20 18 20L6 20C4.5 20 3.3 18.8 3.3 17.25S4.5 14.5 6 14.5Z',
    ),
    round(6, 17.5, 3, p),
  ],
  'wicker-basket': () => [
    path('M3 10.5L21 10.5L19 20.5L5 20.5Z'),
    path('M7 10.5C7 1.5 17 1.5 17 10.5'),
    path('M7.5 10.5L8.5 20.5M12 10.5L12 20.5M16.5 10.5L15.5 20.5'),
    path('M4 15.5L20 15.5'),
  ],
  'storage-box': (p) => [
    rect(3, 4.5, 18, 5, R(1.5, p, 2.5)),
    path('M4.5 9.5L4.5 19A1.5 1.5 0 0 0 6 20.5L18 20.5A1.5 1.5 0 0 0 19.5 19L19.5 9.5'),
    path('M9.5 13.5L14.5 13.5'),
  ],
  'storage-bin': (p) => [
    poly(
      [
        [3.5, 5],
        [20.5, 5],
        [18.5, 18.5],
        [5.5, 18.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M2.5 5L21.5 5'),
    rect(9, 8.5, 6, 3, R(1.5, p, 1.5)),
  ],
  'lidded-jar': (p) => [
    rect(6.5, 4, 11, 3.5, R(1.5, p, 1.75)),
    path('M10 4L14 4'),
    path(
      'M7.5 7.5C5.5 9 4.5 10.5 4.5 12.5L4.5 18A3 3 0 0 0 7.5 21L16.5 21A3 3 0 0 0 19.5 18L19.5 12.5C19.5 10.5 18.5 9 16.5 7.5',
    ),
    path('M8 13.5L16 13.5'),
  ],
  'curtain-rod': (p) => [
    path('M5.5 4.5L18.5 4.5'),
    round(4, 4.5, 1.5, p),
    round(20, 4.5, 1.5, p),
    path('M8 4.5L8 8.5M12 4.5L12 8.5M16 4.5L16 8.5'),
    path('M6 8.5L18 8.5L18 20C16.5 21.5 15.5 21.5 14 20S11.5 18.5 10 20S7.5 21.5 6 20Z'),
    path('M10 11.5L10 16.5M14 11.5L14 16.5'),
  ],
  'curtain-tieback': (p) => [
    path('M3 3L21 3'),
    path('M6 3L17 3C17 8 13.5 10 13.5 13S17 17 17 21L6 21C6 17 9.5 16 9.5 13S6 8 6 3Z'),
    rect(8, 11.5, 7, 3, R(1.5, p, 1.5)),
    path('M15 13C17.5 13 19 14.5 19 16.5'),
    path('M19 16.5L17.5 20L20.5 20Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'log-basket': P(5, ['rattle'], lift(ALL, [12, 21], 1)),
  'fire-screen': P(5, ['fold'], swing(ALL, [12, 20], 4)),
  'fire-poker': P(3, ['poke'], lift(ALL, [11.5, 21.5], 1)),
  'log-stack': P(6, ['roll'], lift(ALL, [11.85, 20.5], 1)),
  'wicker-basket': P(4, ['bounce'], lift(ALL, [12, 20.5], 1)),
  'storage-box': P(3, ['open'], lift(0, [12, 7], 1)),
  'storage-bin': P(3, ['slide'], lift(ALL, [12, 18.5], 1)),
  'lidded-jar': P(4, ['bounce'], lift([0, 1], [12, 5.75], 1)),
  'curtain-rod': P(6, ['sway'], swing([4, 5], [12, 8.5], 4)),
  'curtain-tieback': P(5, ['sway'], swing([3, 4], [15, 13], 8)),
}
