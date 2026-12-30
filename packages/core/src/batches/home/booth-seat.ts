// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'booth-seat': 'home',
  'high-chair': 'home',
  'banquette-table': 'home',
  'bistro-chair': 'home',
  'bistro-table': 'home',
  'host-stand': 'home',
  'service-hatch': 'home',
  'coat-check-ticket': 'home',
}

export const recipes: Record<string, Recipe> = {
  'booth-seat': () => [
    path('M2.5 20.5L2.5 5.5C2.5 3.2 6 3.2 6 5.5L6 14L8.5 14L8.5 20.5Z'),
    path('M21.5 20.5L21.5 5.5C21.5 3.2 18 3.2 18 5.5L18 14L15.5 14L15.5 20.5Z'),
    path('M9.5 10L14.5 10'),
    path('M12 10L12 20.5'),
  ],
  'high-chair': (p) => [
    rect(8, 2.5, 8, 8, R(3, p, 4)),
    rect(5, 10.5, 14, 3, R(1.5, p, 1.5)),
    path('M8 13.5L5.5 21.5'),
    path('M16 13.5L18.5 21.5'),
    path('M6.77 17.5L17.23 17.5'),
  ],
  'banquette-table': () => [
    path('M2.5 17.5L2.5 5.5C2.5 3.5 6.5 3.5 6.5 5.5L6.5 13L12 13C12.8 13 13.5 13.7 13.5 14.5L13.5 17.5Z'),
    path('M4 17.5L4 20.5'),
    path('M11.5 17.5L11.5 20.5'),
    path('M13.5 9L21.5 9'),
    path('M17.5 9L17.5 20.5'),
    path('M15 20.5L20 20.5'),
  ],
  'bistro-chair': () => [
    path('M7 13.5L7 8C7 5.2 9.2 3 12 3S17 5.2 17 8L17 13.5'),
    path('M10 13.5L10 9C10 7.9 10.9 7 12 7S14 7.9 14 9L14 13.5'),
    path('M5 13.5L19 13.5'),
    path('M7.5 13.5C7.5 16.5 7 19 6 21.5'),
    path('M16.5 13.5C16.5 16.5 17 19 18 21.5'),
  ],
  'bistro-table': (p) => [
    rect(3.5, 4.5, 17, 3, R(1.5, p, 1.5)),
    path('M12 7.5L12 16'),
    path('M7 19.5C7 17.5 9 16 12 16S17 17.5 17 19.5'),
  ],
  'host-stand': (p) => [
    poly(
      [
        [4, 8],
        [18.5, 3.5],
        [20, 7.5],
        [5.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [8.5, 11],
        [16, 8.7],
        [16, 20.5],
        [8.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 20.5L19 20.5'),
  ],
  'service-hatch': (p) => [
    rect(4, 5.5, 16, 13.5, R(2, p, 6.75)),
    path('M2.5 19L21.5 19'),
    path('M4 9L20 9'),
    path('M7.5 19C7.5 15.5 9.5 13.5 12 13.5S16.5 15.5 16.5 19'),
    path('M12 11.5L12 13.5'),
  ],
  'coat-check-ticket': (p) => [
    path(
      'M2.5 6.5C2.5 5.7 3.2 5 4 5L20 5C20.8 5 21.5 5.7 21.5 6.5L21.5 9.5C20.1 9.5 19 10.6 19 12S20.1 14.5 21.5 14.5L21.5 17.5C21.5 18.3 20.8 19 20 19L4 19C3.2 19 2.5 18.3 2.5 17.5L2.5 14.5C3.9 14.5 5 13.4 5 12S3.9 9.5 2.5 9.5Z',
    ),
    path('M10.5 9C10.5 8.2 11.2 7.5 12 7.5S13.5 8.2 13.5 9C13.5 10.2 12 10.2 12 11.78'),
    poly(
      [
        [12, 11.5],
        [17, 15.5],
        [7, 15.5],
      ],
      [1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'booth-seat': P(4, ['pop'], pop([2, 3], [12, 20.5], 0.1)),
  'high-chair': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'banquette-table': P(6, ['pop'], pop([3, 4, 5], [17.5, 20.5], 0.1)),
  'bistro-chair': P(5, ['swing'], swing(ALL, [12, 21.5], 4)),
  'bistro-table': P(3, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'host-stand': P(3, ['lift'], lift(0, [12, 7.75], 1)),
  'service-hatch': P(5, ['lift'], lift([3, 4], [12, 19], 1)),
  'coat-check-ticket': P(3, ['swing'], swing(ALL, [12, 12], 6)),
}
