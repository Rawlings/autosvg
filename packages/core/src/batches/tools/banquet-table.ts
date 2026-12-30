// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'banquet-table': 'tools',
  'marquee-tent': 'tools',
  gazebo: 'tools',
  'dance-floor': 'tools',
  'stage-riser': 'tools',
  'string-lights': 'tools',
  'balloon-arch': 'tools',
  centerpiece: 'tools',
  'place-card': 'tools',
  'seating-chart': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'banquet-table': () => [
    path('M2.5 11L21.5 11'),
    path('M4 11L3 20.5C5 21.5 6.5 19.5 8 20.5S10.5 21.5 12 20.5S14.5 21.5 16 20.5S19 21.5 21 20.5L20 11'),
    path('M8.5 11C8.5 6.5 15.5 6.5 15.5 11'),
    path('M5 11L5 7'),
    path('M19 11L19 7'),
    dot(5, 4),
    dot(19, 4),
  ],
  'marquee-tent': () => [
    path('M3 11L12 4.5L21 11C19.5 13 18 13 16.5 11C15 13 13.5 13 12 11C10.5 13 9 13 7.5 11C6 13 4.5 13 3 11Z'),
    path('M4.5 12.3L4.5 21'),
    path('M19.5 12.3L19.5 21'),
    path('M12 4.5L12 2.8'),
    path('M3 21L21 21'),
  ],
  gazebo: () => [
    path('M3 9.5C7 8.7 10.5 6.5 12 3.5C13.5 6.5 17 8.7 21 9.5Z'),
    path('M5.5 9.5L5.5 20M18.5 9.5L18.5 20'),
    path('M10 9.5L10 20M14 9.5L14 20'),
    path('M5.5 15L10 15M14 15L18.5 15'),
    path('M3 20L21 20'),
  ],
  'dance-floor': (p) => [
    poly(
      [
        [6.5, 13.5],
        [17.5, 13.5],
        [21.5, 21],
        [2.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 13.5L12 21'),
    path('M4.5 17.2L19.5 17.2'),
    round(12, 7.5, 3.5, p),
    path('M8.5 7.5L15.5 7.5'),
    path('M12 4L12 2.5'),
  ],
  'stage-riser': (p) => [
    rect(2.5, 15, 19, 6, R(1, p, 3)),
    path('M8.8 15L8.8 21'),
    path('M15.2 15L15.2 21'),
    rect(9.5, 2.5, 5, 7, R(2.5, p, 2.5)),
    path('M12 9.5L12 15'),
  ],
  'string-lights': (p) => [
    path('M2.5 5.5C6.5 11 17.5 11 21.5 5.5'),
    path('M6 8.3L6 11'),
    path('M12 9.6L12 13.5'),
    path('M18 8.3L18 11'),
    round(6, 13.5, 2.5, p),
    round(12, 16, 2.5, p),
    round(18, 13.5, 2.5, p),
  ],
  'balloon-arch': (p) => [
    round(5, 18.5, 2.5, p),
    round(5, 13.5, 2.5, p),
    round(7, 8.5, 2.5, p),
    round(12, 6, 2.5, p),
    round(17, 8.5, 2.5, p),
    round(19, 13.5, 2.5, p),
    round(19, 18.5, 2.5, p),
  ],
  centerpiece: (p) => [
    path('M8 14L16 14L14.5 20C14.3 20.6 14 21 13.5 21L10.5 21C10 21 9.7 20.6 9.5 20Z'),
    round(12, 6, 3, p),
    round(7, 9.5, 2.5, p),
    round(17, 9.5, 2.5, p),
    path('M12 9L12 14M8.5 11.5L10.5 14M15.5 11.5L13.5 14'),
  ],
  'place-card': (p) => [
    poly(
      [
        [2.5, 17],
        [5.5, 6.5],
        [16.5, 6.5],
        [19, 17],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16.33 6.72L21.5 15L18.52 16.62'),
    path('M8 10.5L14 10.5'),
    path('M8.5 13.5L13 13.5'),
  ],
  'seating-chart': (p) => [
    round(12, 12, 4.5, p),
    path('M9.5 4C11 3.2 13 3.2 14.5 4'),
    path('M9.5 20C11 20.8 13 20.8 14.5 20'),
    path('M4 9.5C3.2 11 3.2 13 4 14.5'),
    path('M20 9.5C20.8 11 20.8 13 20 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'banquet-table': P(7, ['serve'], pop(2, [12, 11], 0.12)),
  'marquee-tent': P(5, ['rattle'], swing(3, [12, 4.5], 10)),
  gazebo: P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'dance-floor': P(6, ['spin'], swing([3, 4], [12, 2.5], 8)),
  'stage-riser': P(5, ['sing'], press(3, [12, 6], 1)),
  'string-lights': P(7, ['twinkle'], ...stagger([4, 5, 6], { x: 0, y: 0.8 })),
  'balloon-arch': P(7, ['float'], ...stagger([1, 3, 5], { x: 0, y: -0.8 })),
  centerpiece: P(5, ['sway'], swing([1, 2, 3], [12, 14], 4)),
  'place-card': P(4, ['flip'], rattle(ALL, [12.16, 17], 0.8)),
  'seating-chart': P(5, ['pop'], pop(0, [12, 12], 0.12)),
}
