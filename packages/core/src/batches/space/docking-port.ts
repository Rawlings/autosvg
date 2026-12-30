// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'docking-port': 'space',
  'airlock-hatch': 'space',
  'robotic-arm-space': 'space',
  'solar-array-wing': 'space',
  'antenna-dish-deep-space': 'space',
  'ground-station': 'space',
  'mission-console': 'space',
  'launch-countdown-clock': 'space',
  'astronaut-helmet': 'space',
  'space-suit': 'space',
}

export const recipes: Record<string, Recipe> = {
  'docking-port': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 4.5, p),
    path('M10 7.94L10 5.5L14 5.5L14 7.94'),
    path('M16.49 12.36L18.63 13.52L16.63 16.98L14.55 15.71'),
    path('M9.45 15.71L7.37 16.98L5.37 13.52L7.51 12.36'),
  ],
  'airlock-hatch': (p) => [
    rect(4, 2.5, 16, 19, R(5, p, 8)),
    round(12, 10, 3.5, p),
    path('M12 6.5L12 13.5M8.5 10L15.5 10'),
    path('M10 17.5L14 17.5'),
  ],
  'robotic-arm-space': (p) => [
    rect(3.5, 17, 6, 4.5, R(1, p, 2.25)),
    pline(
      [
        [6.5, 17],
        [6.5, 8.5],
        [15, 5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M15 5L18.5 11.5'),
    round(6.5, 7, 2, p),
    round(15.5, 4.5, 2, p),
    path('M16 14.5C16 10.5 21 10.5 21 14.5M16 14.5L16 16.5M21 14.5L21 16.5'),
  ],
  'solar-array-wing': (p) => [
    rect(6.5, 3, 15, 7, R(0.5, p, 3.5)),
    rect(6.5, 14, 15, 7, R(0.5, p, 3.5)),
    path('M2.5 12L21.5 12'),
    path('M11.5 3L11.5 10M16.5 3L16.5 10M11.5 14L11.5 21M16.5 14L16.5 21'),
    path('M14 10v4'),
  ],
  'antenna-dish-deep-space': (p) => [
    path('M4 6C3 10 4.5 13.5 7.5 15S15.5 16 18.5 13.5Z'),
    path('M11.55 9.9L16 5'),
    round(17, 4, 1.5, p),
    path('M9.5 15.6L7.5 21.5M14 15.7L16.5 21.5M5 21.5L20 21.5'),
  ],
  'ground-station': (p) => [
    path('M3 8C3 13 6 16 11 16C12.5 16 14 15.5 15 15L4 4C3.5 5 3 6.5 3 8Z'),
    path('M9.5 9.5L13 6'),
    path('M8 15.5L6.5 21M12 16L13 21'),
    rect(15.5, 16, 6, 5, R(1, p, 2.5)),
    path('M15 2.5C18.5 2.5 21.5 5.5 21.5 9M15 6C16.7 6 18 7.3 18 9'),
  ],
  'mission-console': (p) => [
    rect(3, 3.5, 7.5, 6, R(1, p, 3)),
    rect(13.5, 3.5, 7.5, 6, R(1, p, 3)),
    path('M2.5 16L4.5 12L19.5 12L21.5 16Z'),
    rect(2.5, 16, 19, 4.5, R(1, p, 2.25)),
    path('M7 9.5L7 12M17 9.5L17 12'),
    dot(7, 18),
    dot(10, 18),
    path('M14 18.2L17.5 18.2'),
  ],
  'launch-countdown-clock': (p) => [
    rect(2.5, 4, 19, 12, R(2, p, 6)),
    path('M6 8L8.5 8L8.5 12L6 12ZM15.5 8L18 8L18 12L15.5 12Z'),
    dot(12, 8.5),
    dot(12, 11.5),
    path('M7 16L7 20.5M17 16L17 20.5'),
  ],
  'astronaut-helmet': (p) => [
    round(12, 11, 8.5, p),
    rect(6.5, 7.5, 11, 7, R(3.5, p, 3.5)),
    path('M6.82 17.74L5.5 21.5L18.5 21.5L17.18 17.74'),
    path('M3.5 9.52L3.5 12.48M20.5 9.5L20.5 12.48'),
    path('M14 9.5C15 10 15.5 10.7 15.5 11.5'),
  ],
  'space-suit': (p) => [
    rect(8, 2.5, 8, 7, R(3.5, p, 3.5)),
    path(
      'M8 9.5L4.5 11.5L3 17.5L6 17.5L8 14L8 21.5L11 21.5L11 17L13 17L13 21.5L16 21.5L16 14L18 17.5L21 17.5L19.5 11.5L16 9.5Z',
    ),
    rect(10, 11.5, 4, 3, R(0.5, p, 1.5)),
    path('M10.5 5.5L13.5 5.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'docking-port': P(5, ['dock'], swing([1, 2, 3, 4], [12, 12], 20)),
  'airlock-hatch': P(4, ['turn'], swing([1, 2], [12, 10], 60)),
  'robotic-arm-space': P(6, ['reach'], swing([2, 5], [15.5, 4.7], 12)),
  'solar-array-wing': P(5, ['unfold'], pop([0, 1, 3], [14, 12], 0.06)),
  'antenna-dish-deep-space': P(4, ['track'], swing([0, 1, 2], [11.5, 13], 10)),
  'ground-station': P(5, ['transmit'], pop(4, [18, 6], 0.12)),
  'mission-console': P(8, ['blink'], pop([5, 6], [8.5, 18], 0.3)),
  'launch-countdown-clock': P(5, ['tick'], pop([2, 3], [12, 10], 0.4)),
  'astronaut-helmet': P(5, ['float'], lift(ALL, [12, 12], 1)),
  'space-suit': P(4, ['float'], lift(ALL, [12, 12], 1)),
}
