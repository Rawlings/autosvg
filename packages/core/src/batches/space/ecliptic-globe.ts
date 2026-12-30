// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ecliptic-globe': 'space',
  'zodiac-wheel': 'space',
  'light-curve': 'space',
  'spectrum-bars': 'space',
  'transit-of-planet': 'space',
  occultation: 'space',
  'space-shuttle': 'space',
  'booster-rocket': 'space',
  'launch-tower': 'space',
  'lagrange-points': 'space',
}

export const recipes: Record<string, Recipe> = {
  'ecliptic-globe': (p) => [
    round(12, 12, 7.5, p),
    path('M4.5 12C4.5 13.5 7.8 15 12 15S19.5 13.5 19.5 12'),
    path('M5.33 15.43C3.5 17 2.5 18.5 3.2 19.2C4.5 20.5 9.5 18 14.5 13.5S22 5.5 20.8 4.5C20 3.8 18.5 4.5 16.8 6.24'),
    path('M12 2.5L12 4.5M12 19.5L12 21.5'),
  ],
  'zodiac-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 5, p),
    path(
      'M12 2.5L12 7M12 17L12 21.5M2.5 12L7 12M17 12L21.5 12M5.3 5.3L8.5 8.5M15.5 15.5L18.7 18.7M18.7 5.3L15.5 8.5M8.5 15.5L5.3 18.7',
    ),
    dot(12, 12),
  ],
  'light-curve': (p) => [
    path('M3.5 3L3.5 20.5L21 20.5'),
    path('M6 8.5L9.5 8.5C11 8.5 11 15 12.5 15L14 15C15.5 15 15.5 8.5 17 8.5L20.5 8.5'),
    dot(7, 5.5),
    dot(18, 5.5),
    round(13, 6, 2, p),
  ],
  'spectrum-bars': (p) => [
    rect(2.5, 4.5, 19, 11, R(1, p, 5.5)),
    path('M5.5 4.5L5.5 15.5'),
    path('M8 4.5L8 15.5'),
    path('M14 4.5L14 15.5'),
    path('M18.5 4.5L18.5 15.5'),
    path('M3 19.5L21 19.5M5 18.5L5 19.5M12 18.5L12 19.5M19 18.5L19 19.5'),
  ],
  'transit-of-planet': (p) => [
    round(12, 12, 9.5, p),
    round(14, 10.5, 2.5, p),
    path('M3.6 16.45L6 15.2M8.5 13.8L11 12.5M17.5 8.8L20.24 7.26'),
  ],
  occultation: (p) => [round(10.5, 12, 7, p), path('M15.4 7A5 5 0 1 1 15.4 17'), dot(19.5, 4), dot(20.5, 20)],
  'space-shuttle': () => [
    path(
      'M12 2.5C14 3.5 15 6 15 9L15 12.5L20.5 18L20.5 19.5L15 19.5L15 18.5L9 18.5L9 19.5L3.5 19.5L3.5 18L9 12.5L9 9C9 6 10 3.5 12 2.5Z',
    ),
    path('M10.5 7.5L13.5 7.5'),
    path('M10.5 18.5L10.5 21M13.5 18.5L13.5 21'),
  ],
  'booster-rocket': () => [
    path('M10 6.5C10 5 11 3.5 12 2.5C13 3.5 14 5 14 6.5L14 18.5L10 18.5Z'),
    path('M10 9.5L7.5 8C6 9 5.5 10.5 5.5 12L5.5 18.5L10 18.5'),
    path('M14 9.5L16.5 8C18 9 18.5 10.5 18.5 12L18.5 18.5L14 18.5'),
    path('M6.5 18.5L5.8 21.5M17.5 18.5L18.2 21.5M12 18.5L12 21.5'),
  ],
  'launch-tower': () => [
    path('M5 21.5L5 3L10 3L10 21.5'),
    path('M5 7l5 4-5 4 5 4'),
    path('M10 7L14 7M10 13L15 13'),
    path('M15 8C15 5.5 16 4 17 3C18 4 19 5.5 19 8L19 17L15 17Z'),
    path('M3 21.5L21 21.5'),
  ],
  'lagrange-points': (p) => [
    round(8, 12, 3.5, p),
    round(17, 12, 2, p),
    dot(3, 12),
    dot(13.5, 12),
    dot(21, 12),
    dot(13, 4),
    dot(13, 20),
    path('M16 5.5C17 6.5 17.5 7.7 17.6 9M16 18.5C17 17.5 17.5 16.3 17.6 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ecliptic-globe': P(4, ['turn'], swing(2, [12, 12], 8)),
  'zodiac-wheel': P(4, ['turn'], swing([1, 2], [12, 12], 45)),
  'light-curve': P(5, ['dip'], lift(4, [13.2, 6], 1)),
  'spectrum-bars': P(6, ['scan'], lift([1, 2, 3, 4], [12, 10], 1)),
  'transit-of-planet': P(3, ['transit'], lift(1, [14, 10.5], 2)),
  occultation: P(4, ['pass'], lift(1, [17.9, 12], 1)),
  'space-shuttle': P(3, ['launch'], lift(ALL, [12, 11.75], 1)),
  'booster-rocket': P(4, ['launch'], lift(ALL, [12, 12], 1)),
  'launch-tower': P(5, ['launch'], lift(3, [17, 10], 1.5)),
  'lagrange-points': P(8, ['orbit'], pop(1, [17, 12], 0.15)),
}
