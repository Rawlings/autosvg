// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'brake-bleeder': 'tools',
  'obd-scanner': 'tools',
  'wheel-balancer': 'tools',
  'tire-changer': 'tools',
  'spring-compressor': 'tools',
  'gear-puller': 'tools',
  'battery-charger-clamp': 'tools',
  'parts-washer': 'tools',
  'paint-spray-gun': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'brake-bleeder': (p) => [
    rect(4, 10.5, 10, 11, R(2.5, p, 5)),
    rect(7, 7, 4, 3.5, R(0.5, p, 1.75)),
    path('M9 7L9 5.5C9 3.8 10.3 3 12 3L15.5 3C17.5 3 18.5 4.2 18.5 6L18.5 15.5'),
    rect(16.5, 15.5, 4, 3, R(0.5, p, 1.5)),
    path('M18.5 18.5L18.5 21.5'),
    path('M4 16L14 16'),
  ],
  'obd-scanner': (p) => [
    rect(6, 2.5, 12, 14, R(2.5, p, 6)),
    rect(9, 5.5, 6, 4, R(1, p, 2)),
    dot(10, 13),
    dot(14, 13),
    path('M12 16.5L12 19'),
    poly(
      [
        [8, 19],
        [16, 19],
        [14.5, 21.5],
        [9.5, 21.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'wheel-balancer': (p) => [
    rect(2.5, 10, 8, 11, R(1.5, p, 4)),
    rect(3.5, 3.5, 6, 4, R(1, p, 2)),
    path('M6.5 7.5L6.5 10'),
    path('M10.5 14.5L12.5 14.5'),
    round(17, 14.5, 4.5, p),
    round(17, 14.5, 1.5, p),
  ],
  'tire-changer': (p) => [
    pline(
      [
        [4, 21],
        [4, 3.5],
        [14.5, 3.5],
        [14.5, 9],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(8.5, 11.5, 12, 4.5, R(2, p, 2.25)),
    path('M14.5 16L14.5 21'),
    path('M2.5 21L18 21'),
  ],
  'spring-compressor': (p) => [
    pline(
      [
        [8, 4.5],
        [16, 7.2],
        [8, 10],
        [16, 13],
        [8, 16],
        [16, 19.5],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    path('M4 2.5L4 21.5'),
    path('M20 2.5L20 21.5'),
    path('M4 4.5L20 4.5'),
    path('M4 19.5L20 19.5'),
  ],
  'gear-puller': (p) => [
    path('M8.5 3L15.5 3'),
    path('M12 3L12 11.5'),
    path('M4.5 7.5L19.5 7.5'),
    pline(
      [
        [4.5, 7.5],
        [4.5, 20],
        [7.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [19.5, 7.5],
        [19.5, 20],
        [16.5, 20],
      ],
      [0, 1, 0],
      p,
    ),
    round(12, 16, 3, p),
    path('M12 13L12 11.5M12 19L12 21M9 16L7.5 16M15 16L16.5 16'),
  ],
  'battery-charger-clamp': () => [
    path('M14 12L11 10.5L9 12L7 9.2L5 10.5L3 8L4.5 5L13.5 8L21 4L21.5 7.5Z'),
    path('M14 12L11 13.5L9 12L7 14.8L5 13.5L3 16L4.5 19L13.5 16L21 20L21.5 16.5Z'),
  ],
  'parts-washer': (p) => [
    path('M2.5 11L21.5 11L21.5 14C21.5 15.1 20.6 16 19.5 16L4.5 16C3.4 16 2.5 15.1 2.5 14Z'),
    path('M5.5 16L4.5 21'),
    path('M18.5 16L19.5 21'),
    pline(
      [
        [4, 11],
        [6, 4],
        [16, 4],
      ],
      [0, 1, 0],
      p,
    ),
    path('M19 11L19 9C19 6.5 15 6.5 15 9'),
    dot(15, 11),
  ],
  'paint-spray-gun': (p) => [
    path('M4 9.5L15 9.5C16 9.5 16.5 10.2 16.5 11L16.5 13C16.5 13.8 16 14.5 15 14.5L4 14.5Z'),
    path('M10 14.5L12 20.5L16 20.5L14.5 14.5'),
    rect(8.5, 3, 6, 6.5, R(2, p, 3)),
    path('M2.5 9.5L4 9.5'),
    path('M19 9L21.5 7.5M19.5 12L21.5 12M19 15L21.5 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'brake-bleeder': P(6, ['rattle'], rattle(ALL, [12.25, 12.25], 0.8)),
  'obd-scanner': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'wheel-balancer': P(6, ['swing'], swing([4, 5], [17.2, 14.5], 40)),
  'tire-changer': P(4, ['press'], press(0, [9.25, 21], 0.9)),
  'spring-compressor': P(5, ['press'], press(0, [12, 12], 0.85)),
  'gear-puller': P(7, ['bounce'], lift([0, 1], [12, 3], 0.9)),
  'battery-charger-clamp': P(2, ['press'], press(0, [21.5, 8], 0.9)),
  'parts-washer': P(6, ['bounce'], lift(4, [17, 11], 1)),
  'paint-spray-gun': P(5, ['stagger'], pop(4, [19, 12], 0.2)),
}
