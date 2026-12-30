// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gothic-cathedral': 'buildings',
  basilica: 'buildings',
  monastery: 'buildings',
  'bell-tower': 'buildings',
  'clock-tower': 'buildings',
  cupola: 'buildings',
  spire: 'buildings',
  turret: 'buildings',
  keep: 'buildings',
  'castle-gate': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'gothic-cathedral': (p) => [
    path('M7 21L7 9L12 2.5L17 9L17 21'),
    round(12, 11, 2.5, p),
    path('M10 21L10 18C10 16.8 10.8 15.8 12 15C13.2 15.8 14 16.8 14 18L14 21'),
    path('M7 12C4.5 12.5 3 14.5 3 17L3 21M17 12C19.5 12.5 21 14.5 21 17L21 21'),
    path('M3 21L21 21'),
  ],
  basilica: (p) => [
    path('M12 2L12 7M10.5 3.5L13.5 3.5'),
    path('M7 11l5-4 5 4'),
    path('M7 21V11M17 11v10'),
    path('M7 13L2.5 15.5L2.5 21M17 13L21.5 15.5L21.5 21'),
    round(12, 13, 2, p),
    path('M10 21L10 18.5A2 2 0 0 1 14 18.5L14 21'),
    path('M2.5 21L21.5 21'),
  ],
  monastery: () => [
    path('M3 21V11h12v10'),
    path('M2 11l2-3h10l2 3z'),
    path('M15 21V5l3-3 3 3v16'),
    path('M5 21L5 17A1.5 1.5 0 0 1 8 17L8 21M10 21L10 17A1.5 1.5 0 0 1 13 17L13 21'),
    path('M18 7.5L18 11.5M16.8 8.8L19.2 8.8'),
    path('M3 21L21 21'),
  ],
  'bell-tower': (p) => [
    poly(
      [
        [6, 8],
        [12, 2.5],
        [18, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 8L7.5 21M16.5 8L16.5 21'),
    path('M9.5 14C10.3 13.4 10 10 12 10S13.7 13.4 14.5 14Z'),
    dot(12, 15.5),
    path('M7.5 17.5L16.5 17.5'),
    path('M4 21L20 21'),
  ],
  'clock-tower': (p) => [
    path('M12 2.5L12 4.21'),
    poly(
      [
        [7, 9],
        [12, 4],
        [17, 9],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(7, 9, 10, 8, R(0.5, p, 4)),
    path('M12 10.8L12 13L14 13'),
    path('M8 17L8 22M16 17L16 22M10.5 22L10.5 20.5A1.5 1.5 0 0 1 13.5 20.5L13.5 22'),
    path('M5 22L19 22'),
  ],
  cupola: () => [
    path('M12 2v3'),
    path('M7 11C7 7.5 9 5 12 5S17 7.5 17 11Z'),
    path('M8 11v6M16 11v6M12 11v6'),
    path('M6 17L18 17'),
    path('M2 22C4 19 6 18 8 17M22 22C20 19 18 18 16 17'),
  ],
  spire: (p) => [
    path('M12 2.5L12 7.87M10.5 4L13.5 4'),
    poly(
      [
        [8.5, 16],
        [12, 7],
        [15.5, 16],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(8.5, 16, 7, 6, R(0.5, p, 3)),
    path('M5 22L5 17L6.5 14L8.5 17M19 22L19 17L17.5 14L15.5 17'),
    path('M11 20L11 18.5A1 1 0 0 1 13 18.5L13 20'),
    path('M3 22L21 22'),
  ],
  turret: (p) => [
    poly(
      [
        [9, 8],
        [14, 2.5],
        [19, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 8L10.5 15L17.5 15L17.5 8'),
    path('M10.5 15C11 17 12.5 18.5 14 19.5C15.5 18.5 17 17 17.5 15'),
    path('M14 10L14 12.5'),
    path('M5 22L5 4M5 12L10.5 12M5 17L11.29 17M5 7L9.67 7'),
  ],
  keep: () => [
    path('M4 21L4 4L7 4L7 6L10.5 6L10.5 4L13.5 4L13.5 6L17 6L17 4L20 4L20 21'),
    path('M10 21v-4a2 2 0 0 1 4 0v4'),
    path('M8 9.5L8 12.5M16 9.5L16 12.5M12 9.5L12 12.5'),
    path('M2 21L22 21'),
  ],
  'castle-gate': () => [
    path('M2 20L2 4L4 4L4 6L6 6L6 4L8 4L8 20'),
    path('M16 20L16 4L18 4L18 6L20 6L20 4L22 4L22 20'),
    path('M8 8L16 8'),
    path('M8 20L8 16A4 4 0 0 1 16 16L16 20'),
    path('M10.5 12.32L10.5 18M13.5 12.5L13.5 18M8 16L16 16'),
    path('M2 20L22 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gothic-cathedral': P(5, ['pop'], pop(1, [12, 11], 0.12)),
  basilica: P(7, ['lift'], lift(0, [12, 7], 1)),
  monastery: P(6, ['lift'], lift(2, [18, 21], 0.8)),
  'bell-tower': P(6, ['swing'], swing([2, 3], [12, 10], 15)),
  'clock-tower': P(6, ['swing'], swing(3, [12, 13], 30)),
  cupola: P(5, ['pop'], pop([0, 1], [12, 11], 0.1)),
  spire: P(6, ['lift'], lift(0, [12, 7.87], 1)),
  turret: P(5, ['lift'], lift(0, [14, 8], 1)),
  keep: P(4, ['lift'], lift(2, [12, 11], 0.8)),
  'castle-gate': P(6, ['press'], press(4, [12, 15.16], 1)),
}
