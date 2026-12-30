// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sleet-cloud': 'weather',
  'heavy-downpour': 'weather',
  'rainbow-cloud': 'weather',
  'hurricane-spiral': 'weather',
  'dust-storm': 'weather',
  sandstorm: 'weather',
  'heat-wave': 'weather',
  'cold-front': 'weather',
  'warm-front': 'weather',
  'pressure-isobars': 'weather',
  'weather-station': 'weather',
  icicles: 'weather',
  'frost-crystal': 'weather',
  puddle: 'weather',
  'raindrop-ripple': 'weather',
  'flood-waves': 'weather',
  'tsunami-wave': 'weather',
  wildfire: 'weather',
  'avalanche-slope': 'weather',
  landslide: 'weather',
}

export const recipes: Record<string, Recipe> = {
  'sleet-cloud': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M7.5 17L6.5 20'),
    path('M12.5 16.5L12.5 21.5M10.3 17.75L14.7 20.25M14.7 17.75L10.3 20.25'),
    path('M18.5 17L17.5 20'),
  ],
  'heavy-downpour': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M7 16.5L5 21.5'),
    path('M11 16.5L9 21.5'),
    path('M15 16.5L13 21.5'),
    path('M19 16.5L17 21.5'),
  ],
  'rainbow-cloud': () => [
    path('M2.5 16C2.5 9 6.5 4.5 12 4.5C16.5 4.5 20 7.5 21 12.5'),
    path('M6.5 16C6.5 12 8.8 8.5 12 8.5C14.2 8.5 16 9.8 17 12'),
    path(
      'M13 20C11.6 20 10.5 19 10.5 17.8C10.5 16.6 11.4 15.8 12.6 15.8C12.9 14.2 14.4 13 16.2 13C18 13 19.4 14.2 19.7 15.8C20.8 15.9 21.5 16.8 21.5 17.9C21.5 19.1 20.5 20 19.3 20Z',
    ),
  ],
  'hurricane-spiral': (p) => [
    round(12, 12, 4.5, p),
    dot(12, 12),
    path('M7.5 12C7.5 6.5 11 3 17.5 3'),
    path('M16.5 12C16.5 17.5 13 21 6.5 21'),
  ],
  'dust-storm': () => [
    path('M3 8L14 8C17.5 8 17.5 3.5 14.5 4'),
    path('M3 12L18 12C22 12 22 17 18.5 16'),
    path('M3 16L12 16C15 16 15 20.5 12 20'),
    dot(4, 4.5),
    dot(8, 4.5),
    dot(4, 20),
    dot(19, 8.5),
  ],
  sandstorm: () => [
    path('M3 6L13 6C16 6 16 2.5 13.5 3'),
    path('M3 10L18 10C21.5 10 21.5 5.5 18.5 6'),
    path('M2.5 21C7 15 11 14.5 14 17.5C16.5 16 19.5 17.5 21.5 21Z'),
    dot(5, 14),
    dot(12, 13),
    dot(19, 14),
  ],
  'heat-wave': (p) => [
    round(12, 8.5, 3, p),
    path('M12 2.5L12 4'),
    path('M5 8.5L7 8.5'),
    path('M17 8.5L19 8.5'),
    path('M6.5 3.5L8 5'),
    path('M17.5 3.5L16 5'),
    path('M3 15C5 13 7 13 9 15S13 17 15 15S19 13 21 15'),
    path('M3 20C5 18 7 18 9 20S13 22 15 20S19 18 21 20'),
  ],
  'cold-front': (p) => [
    path('M3.5 3.5L20.5 20.5'),
    poly(
      [
        [5, 5],
        [11.5, 4.5],
        [11, 11],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 13],
        [19.5, 12.5],
        [19, 19],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'warm-front': () => [
    path('M3.5 3.5L20.5 20.5'),
    path('M5 5A4.24 4.24 0 0 1 11 11'),
    path('M13 13A4.24 4.24 0 0 1 19 19'),
  ],
  'pressure-isobars': (p) => [
    path('M3 12C2.5 6 8 2.5 13 3C18 3.5 22 7.5 21 13C20 19 15 22 10 20.5C5.5 19.2 3.3 16 3 12Z'),
    path('M7 12.5C6.5 8.5 9.5 7 12.5 7C16 7 17.8 9.5 17 13C16.2 16.5 13 18 10.5 16.8C8.5 15.8 7.3 14.5 7 12.5Z'),
    round(12, 12, 1.5, p),
  ],
  'weather-station': (p) => [
    round(4.5, 5.5, 2, p),
    round(19.5, 5.5, 2, p),
    path('M6.5 5.5L17.5 5.5'),
    path('M12 5.5L12 21'),
    path('M7 21L17 21'),
    path('M5 12.5L17.71 12.5'),
    poly(
      [
        [17.5, 12.5],
        [20.5, 9.5],
        [20.5, 15.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  icicles: (p) => [
    poly(
      [
        [3, 4.5],
        [21, 4.5],
        [19, 15.5],
        [17, 7.5],
        [14.5, 21.5],
        [12, 7.5],
        [9.5, 13.5],
        [7, 7.5],
        [5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  'frost-crystal': () => [
    path('M12 2.5L12 21.5M3.8 7.25L20.2 16.75M20.2 7.25L3.8 16.75'),
    path('M9.5 3.5L12 6L14.5 3.5M9.5 20.5L12 18L14.5 20.5'),
    path('M3.5 10.75L7 9.75L6 6.25M18 17.75L17 14.25L20.5 13.25'),
    path('M18 6.25L17 9.75L20.5 10.75M3.5 13.25L7 14.25L6 17.75'),
  ],
  puddle: () => [
    path(
      'M5 14.5C8 13 10 15 13 14C17 12.5 21.5 14 21.5 17C21.5 20 16 21 11 20.5C6 20 2.5 19.5 2.5 17.5C2.5 16 3.5 15.2 5 14.5Z',
    ),
    path('M12 2.5C13.5 4.8 14.5 6.2 14.5 7.5A2.5 2.5 0 0 1 9.5 7.5C9.5 6.2 10.5 4.8 12 2.5Z'),
    path('M7 17.5L11 17.5'),
    path('M5 8L6 10'),
    path('M19 8L18 10'),
  ],
  'raindrop-ripple': () => [
    path('M12 2.5C14 5.5 15.5 7.5 15.5 9.5A3.5 3.5 0 0 1 8.5 9.5C8.5 7.5 10 5.5 12 2.5Z'),
    path('M7 17C7 15.5 9.2 14.8 12 14.8S17 15.5 17 17S14.8 19.2 12 19.2S7 18.5 7 17Z'),
    path(
      'M5.5 13.5C3.6 14.4 2.5 15.6 2.5 17C2.5 19.5 6.8 21.5 12 21.5S21.5 19.5 21.5 17C21.5 15.6 20.4 14.4 18.5 13.5',
    ),
  ],
  'flood-waves': (p) => [
    pline(
      [
        [4, 10],
        [12, 2.5],
        [20, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 7.66L6.5 13'),
    path('M17.5 7.66L17.5 13'),
    rect(10, 9, 4, 4, R(1, p, 2)),
    path('M3 16C4.5 14.5 6 14.5 7.5 16S10.5 17.5 12 16S15 14.5 16.5 16S19.5 17.5 21 16'),
    path('M3 20C4.5 18.5 6 18.5 7.5 20S10.5 21.5 12 20S15 18.5 16.5 20S19.5 21.5 21 20'),
  ],
  'tsunami-wave': () => [
    path('M2.5 21C2.5 11 7.5 3.5 14.5 3.5C18.5 3.5 21.5 6 21.5 9C19.5 7.5 15.5 8 14.5 11C13.5 15 16.5 21 21.5 21Z'),
    path('M7.5 17C7.5 13 8.5 10 11 8'),
  ],
  wildfire: (p) => [
    path('M9 3.5C9.8 6.5 14 8.5 14 13A5 4.5 0 0 1 4 13C4 11 5 9.5 6 8.5C6 10 7 11 8 11C7.5 8.5 8 5.5 9 3.5Z'),
    poly(
      [
        [18, 9],
        [21.5, 18],
        [14.5, 18],
      ],
      [1, 1, 1],
      p,
    ),
    path('M18 18L18 21'),
    path('M2.5 21L21.5 21'),
  ],
  'avalanche-slope': (p) => [
    poly(
      [
        [3, 20],
        [3, 3],
        [22, 20],
      ],
      [1, 1, 1],
      p,
    ),
    path('M11 7C10.5 4.5 13.5 3.5 15 5C17 4 19.5 5.5 19 8C21.5 8.5 21.5 12.5 19 13.5'),
    round(13.5, 11, 1, p),
    round(20.5, 17, 1, p),
  ],
  landslide: (p) => [
    pline(
      [
        [2.5, 3],
        [8, 3],
        [9.5, 9],
        [13, 12],
        [14.5, 17],
        [21.5, 21],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    path('M2.5 21L21.5 21'),
    poly(
      [
        [14, 4],
        [17.5, 3.5],
        [18.5, 7],
        [15, 8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 11],
        [20, 10],
        [21.5, 13],
        [18.5, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sleet-cloud': P(4, ['drip'], ...stagger([1, 2, 3], { x: -0.3, y: 1.2 })),
  'heavy-downpour': P(5, ['drip'], lift([1, 2, 3, 4], [12, 19], 1.2)),
  'rainbow-cloud': P(3, ['rise'], pop([0, 1], [11.75, 16], 0.08), lift(2, [16, 16.5], 1)),
  'hurricane-spiral': P(4, ['spin'], swing(ALL, [12, 12], 25)),
  'dust-storm': P(7, ['drift'], lift([0, 1, 2], [12.03, 12], 1)),
  sandstorm: P(6, ['drift'], lift([0, 1], [11.85, 6.48], 1), ...stagger([3, 4, 5], { x: 1, y: 0 })),
  'heat-wave': P(
    8,
    ['shimmer'],
    pop([1, 2, 3, 4, 5], [12, 8.5], 0.1),
    on(6, [12, 15], wave(1, { n: 1, x: 1 })),
    on(7, [12, 20], wave(1, { n: 1, x: -1 })),
  ),
  'cold-front': P(3, ['drift'], lift(ALL, [12, 12], 1)),
  'warm-front': P(3, ['drift'], lift(ALL, [12, 12], 1)),
  'pressure-isobars': P(3, ['pulse'], pop([1, 2], [12.07, 12.1], 0.08)),
  'weather-station': P(7, ['spin'], pop([0, 1, 2], [12, 5.5], 0.08), swing([5, 6], [12, 12.5], 10)),
  icicles: P(1, ['drip'], lift(ALL, [11.99, 4.5], 1)),
  'frost-crystal': P(4, ['spin'], swing(ALL, [12, 12], 30)),
  puddle: P(5, ['drip'], lift(1, [12, 6.25], 1), ...stagger([3, 4], { x: 0, y: 1 })),
  'raindrop-ripple': P(3, ['ripple'], lift(0, [12, 7.75], 1), pop([1, 2], [12, 17], 0.06)),
  'flood-waves': P(6, ['surge'], lift(4, [12, 16], 0.8), on(5, [12, 20], wave(1, { n: 2, x: -1 }))),
  'tsunami-wave': P(2, ['surge'], lift(ALL, [12, 21], 1)),
  wildfire: P(4, ['flicker'], flicker(0, [9, 17.5])),
  'avalanche-slope': P(4, ['tumble'], lift([1, 2, 3], [16.22, 11.15], 1)),
  landslide: P(4, ['tumble'], lift([2, 3], [17.72, 8.93], 1)),
}
